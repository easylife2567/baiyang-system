#!/usr/bin/env python3
from __future__ import annotations

import re
from collections import defaultdict
from dataclasses import dataclass
from pathlib import Path
from typing import Dict, Iterable, List, Optional, Tuple

from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter


ROOT = Path("/Users/easylife/Project/白杨舆情系统/NPOL")
OUTPUT = ROOT / "NPOL_接口梳理.xlsx"

SOURCE_EXTS = {".js", ".html"}
EXCLUDE_DIRS = {
    "node_modules",
    "vendors",
    "vendor",
    "build",
    "dist",
    "coverage",
    ".git",
    "test",
    "tests",
}
EXCLUDE_FILE_PATTERNS = (
    ".min.js",
    "echarts.js",
    "bootstrap-datetimepicker",
    "flatpickr.js",
)


def load_global_variables() -> Dict[str, str]:
    public_vars = ROOT / "assets/js/public_var.js"
    if not public_vars.exists():
        return {}
    text = public_vars.read_text(encoding="utf-8", errors="ignore")
    lines = text.splitlines()
    return collect_variables(lines)


@dataclass
class ApiCall:
    file_path: str
    line_no: int
    func_name: str
    http_method: str
    url_expr: str
    resolved_url: str
    data_keys: str
    data_expr: str
    note: str


def should_scan(path: Path) -> bool:
    if path.suffix.lower() not in SOURCE_EXTS:
        return False
    if any(part in EXCLUDE_DIRS for part in path.parts):
        return False
    rel = path.relative_to(ROOT).as_posix()
    if any(pattern in rel for pattern in EXCLUDE_FILE_PATTERNS):
        return False
    return True


def strip_inline_comment(value: str) -> str:
    out = []
    in_single = False
    in_double = False
    escaped = False
    for i, ch in enumerate(value):
        if escaped:
            out.append(ch)
            escaped = False
            continue
        if ch == "\\":
            out.append(ch)
            escaped = True
            continue
        if ch == "'" and not in_double:
            in_single = not in_single
            out.append(ch)
            continue
        if ch == '"' and not in_single:
            in_double = not in_double
            out.append(ch)
            continue
        if not in_single and not in_double and ch == "/" and i + 1 < len(value) and value[i + 1] == "/":
            break
        out.append(ch)
    return "".join(out).strip().rstrip(",")


def split_concat(expr: str) -> List[str]:
    parts = []
    buf = []
    in_single = False
    in_double = False
    escaped = False
    for ch in expr:
        if escaped:
            buf.append(ch)
            escaped = False
            continue
        if ch == "\\":
            buf.append(ch)
            escaped = True
            continue
        if ch == "'" and not in_double:
            in_single = not in_single
            buf.append(ch)
            continue
        if ch == '"' and not in_single:
            in_double = not in_double
            buf.append(ch)
            continue
        if ch == "+" and not in_single and not in_double:
            part = "".join(buf).strip()
            if part:
                parts.append(part)
            buf = []
            continue
        buf.append(ch)
    tail = "".join(buf).strip()
    if tail:
        parts.append(tail)
    return parts


def resolve_expr(expr: str, variables: Dict[str, str], depth: int = 0) -> str:
    expr = strip_inline_comment(expr).strip()
    if not expr:
        return ""
    if depth > 8:
        return expr
    if expr in variables:
        return resolve_expr(variables[expr], variables, depth + 1)
    if re.fullmatch(r"['\"].*['\"]", expr, flags=re.S):
        return expr[1:-1]
    parts = split_concat(expr)
    if len(parts) > 1:
        resolved_parts = [resolve_expr(part, variables, depth + 1) for part in parts]
        return "".join(resolved_parts)
    if expr in variables:
        return resolve_expr(variables[expr], variables, depth + 1)
    return expr


def collect_variables(lines: List[str], seed: Optional[Dict[str, str]] = None) -> Dict[str, str]:
    variables: Dict[str, str] = dict(seed or {})
    assign_re = re.compile(r"\b(?:var|let|const)\s+([A-Za-z_$][\w$]*)\s*=\s*(.+?);")
    for line in lines:
        match = assign_re.search(line)
        if match:
            variables[match.group(1)] = match.group(2).strip()
        else:
            short_assign = re.search(r"\b([A-Za-z_$][\w$]*)\s*=\s*([A-Za-z_$][\w$]*|['\"].*?['\"])\s*;", line)
            if short_assign and short_assign.group(1) not in {"i", "j", "k"}:
                variables.setdefault(short_assign.group(1), short_assign.group(2).strip())
    return variables


GLOBAL_VARIABLES = load_global_variables()


def find_matching_brace(text: str, open_index: int) -> int:
    depth = 0
    in_single = False
    in_double = False
    in_template = False
    escaped = False
    in_line_comment = False
    in_block_comment = False
    i = open_index
    while i < len(text):
        ch = text[i]
        nxt = text[i + 1] if i + 1 < len(text) else ""

        if in_line_comment:
            if ch == "\n":
                in_line_comment = False
            i += 1
            continue
        if in_block_comment:
            if ch == "*" and nxt == "/":
                in_block_comment = False
                i += 2
                continue
            i += 1
            continue
        if escaped:
            escaped = False
            i += 1
            continue
        if ch == "\\" and (in_single or in_double or in_template):
            escaped = True
            i += 1
            continue
        if not in_single and not in_double and not in_template:
            if ch == "/" and nxt == "/":
                in_line_comment = True
                i += 2
                continue
            if ch == "/" and nxt == "*":
                in_block_comment = True
                i += 2
                continue
        if ch == "'" and not in_double and not in_template:
            in_single = not in_single
            i += 1
            continue
        if ch == '"' and not in_single and not in_template:
            in_double = not in_double
            i += 1
            continue
        if ch == "`" and not in_single and not in_double:
            in_template = not in_template
            i += 1
            continue
        if in_single or in_double or in_template:
            i += 1
            continue
        if ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0:
                return i
        i += 1
    return -1


def extract_object_value(block: str, key: str) -> Optional[str]:
    match = re.search(rf"\b{re.escape(key)}\s*:\s*", block)
    if not match:
        return None
    start = match.end()
    i = start
    in_single = in_double = in_template = False
    escaped = False
    depth_paren = depth_brace = depth_bracket = 0
    while i < len(block):
        ch = block[i]
        nxt = block[i + 1] if i + 1 < len(block) else ""
        if escaped:
            escaped = False
            i += 1
            continue
        if ch == "\\" and (in_single or in_double or in_template):
            escaped = True
            i += 1
            continue
        if ch == "'" and not in_double and not in_template:
            in_single = not in_single
            i += 1
            continue
        if ch == '"' and not in_single and not in_template:
            in_double = not in_double
            i += 1
            continue
        if ch == "`" and not in_single and not in_double:
            in_template = not in_template
            i += 1
            continue
        if in_single or in_double or in_template:
            i += 1
            continue
        if ch == "(":
            depth_paren += 1
        elif ch == ")":
            depth_paren = max(0, depth_paren - 1)
        elif ch == "{":
            depth_brace += 1
        elif ch == "}":
            if depth_brace == 0 and depth_paren == 0 and depth_bracket == 0:
                break
            depth_brace = max(0, depth_brace - 1)
        elif ch == "[":
            depth_bracket += 1
        elif ch == "]":
            depth_bracket = max(0, depth_bracket - 1)
        elif ch == "," and depth_paren == 0 and depth_brace == 0 and depth_bracket == 0:
            break
        i += 1
    return strip_inline_comment(block[start:i].strip())


def extract_first_level_keys(expr: str) -> Tuple[str, str]:
    expr = expr.strip()
    if not expr.startswith("{"):
        return "", expr
    end = find_matching_brace(expr, 0)
    payload = expr[: end + 1] if end != -1 else expr
    inner = payload[1:-1]
    keys: List[str] = []
    buf = []
    depth_paren = depth_brace = depth_bracket = 0
    in_single = in_double = in_template = False
    escaped = False
    for ch in inner + ",":
        if escaped:
            buf.append(ch)
            escaped = False
            continue
        if ch == "\\" and (in_single or in_double or in_template):
            buf.append(ch)
            escaped = True
            continue
        if ch == "'" and not in_double and not in_template:
            in_single = not in_single
            buf.append(ch)
            continue
        if ch == '"' and not in_single and not in_template:
            in_double = not in_double
            buf.append(ch)
            continue
        if ch == "`" and not in_single and not in_double:
            in_template = not in_template
            buf.append(ch)
            continue
        if in_single or in_double or in_template:
            buf.append(ch)
            continue
        if ch == "{":
            depth_brace += 1
        elif ch == "}":
            depth_brace -= 1
        elif ch == "[":
            depth_bracket += 1
        elif ch == "]":
            depth_bracket -= 1
        elif ch == "(":
            depth_paren += 1
        elif ch == ")":
            depth_paren -= 1
        if ch == "," and depth_paren == 0 and depth_brace == 0 and depth_bracket == 0:
            item = "".join(buf).strip()
            if item:
                key_match = re.match(r"\s*['\"]?([A-Za-z0-9_$-]+)['\"]?\s*:", item)
                if key_match:
                    keys.append(key_match.group(1))
            buf = []
        else:
            buf.append(ch)
    return ", ".join(keys), payload


def nearest_function_name(lines: List[str], line_no: int) -> str:
    search_start = max(0, line_no - 25)
    patterns = [
        re.compile(r"function\s+([A-Za-z_$][\w$]*)\s*\("),
        re.compile(r"([A-Za-z_$][\w$]*)\s*=\s*function\b"),
        re.compile(r"([A-Za-z_$][\w$]*)\s*:\s*function\b"),
    ]
    for idx in range(line_no - 1, search_start - 1, -1):
        line = lines[idx]
        for pattern in patterns:
            match = pattern.search(line)
            if match:
                return match.group(1)
    return "global"


def normalize_method(value: str) -> str:
    return value.strip().strip("'\"").upper()


def looks_like_api(url_expr: str, resolved_url: str) -> bool:
    target = (resolved_url or url_expr or "").lower()
    api_markers = (
        ".asmx",
        "/api",
        "jsonnew",
        "jsonnew.asmx",
        "jsonnew.asmx/",
        "toolkits",
        "http://",
        "https://",
    )
    return any(marker in target for marker in api_markers)


def extract_ajax_calls(path: Path, text: str, lines: List[str]) -> List[ApiCall]:
    calls: List[ApiCall] = []
    variables = collect_variables(lines, GLOBAL_VARIABLES)
    idx = 0
    while True:
        ajax_idx = text.find("$.ajax", idx)
        if ajax_idx == -1:
            break
        brace_idx = text.find("{", ajax_idx)
        if brace_idx == -1:
            break
        end_idx = find_matching_brace(text, brace_idx)
        if end_idx == -1:
            break
        block = text[brace_idx : end_idx + 1]
        line_no = text.count("\n", 0, ajax_idx) + 1

        method = extract_object_value(block, "type") or extract_object_value(block, "method") or "GET"
        url_expr = extract_object_value(block, "url") or ""
        if not url_expr:
            idx = end_idx + 1
            continue
        data_expr = extract_object_value(block, "data") or ""
        data_keys, data_payload = extract_first_level_keys(data_expr)
        resolved_url = resolve_expr(url_expr, variables)
        note = ""
        if (
            not resolved_url
            or resolved_url == url_expr
            or re.match(r"^[A-Za-z_$][\w$]*", resolved_url)
            or not (resolved_url.startswith("/") or resolved_url.startswith("http"))
        ):
            note = "URL含变量或运行时拼接，建议人工复核"
        calls.append(
            ApiCall(
                file_path=str(path.relative_to(ROOT)),
                line_no=line_no,
                func_name=nearest_function_name(lines, line_no),
                http_method=normalize_method(method),
                url_expr=url_expr,
                resolved_url=resolved_url,
                data_keys=data_keys,
                data_expr=data_payload,
                note=note,
            )
        )
        idx = end_idx + 1
    return calls


def extract_direct_calls(path: Path, text: str, lines: List[str], variables: Dict[str, str]) -> List[ApiCall]:
    calls: List[ApiCall] = []
    direct_patterns = {
        "GET": re.compile(r"\$\.get\(\s*([^,\n]+)"),
        "POST": re.compile(r"\$\.post\(\s*([^,\n]+)"),
        "FETCH": re.compile(r"fetch\(\s*([^,\n]+)"),
    }
    for method, pattern in direct_patterns.items():
        for match in pattern.finditer(text):
            url_expr = strip_inline_comment(match.group(1))
            line_no = text.count("\n", 0, match.start()) + 1
            resolved_url = resolve_expr(url_expr, variables)
            if not looks_like_api(url_expr, resolved_url):
                continue
            calls.append(
                ApiCall(
                    file_path=str(path.relative_to(ROOT)),
                    line_no=line_no,
                    func_name=nearest_function_name(lines, line_no),
                    http_method=method,
                    url_expr=url_expr,
                    resolved_url=resolved_url,
                    data_keys="",
                    data_expr="",
                    note="直接调用，参数需人工复核",
                )
            )
    return calls


def collect_calls() -> List[ApiCall]:
    calls: List[ApiCall] = []
    for path in sorted(ROOT.rglob("*")):
        if not path.is_file() or not should_scan(path):
            continue
        text = path.read_text(encoding="utf-8", errors="ignore")
        lines = text.splitlines()
        variables = collect_variables(lines, GLOBAL_VARIABLES)
        calls.extend(extract_ajax_calls(path, text, lines))
        calls.extend(extract_direct_calls(path, text, lines, variables))
    return calls


def autosize(ws) -> None:
    for column_cells in ws.columns:
        length = 0
        for cell in column_cells:
            value = "" if cell.value is None else str(cell.value)
            length = max(length, len(value))
            cell.alignment = Alignment(vertical="top", wrap_text=True)
        width = min(max(length + 2, 12), 60)
        ws.column_dimensions[get_column_letter(column_cells[0].column)].width = width


def add_header_style(ws) -> None:
    fill = PatternFill("solid", fgColor="DCE6F1")
    font = Font(bold=True)
    for cell in ws[1]:
        cell.fill = fill
        cell.font = font
        cell.alignment = Alignment(horizontal="center", vertical="center")


def write_workbook(calls: List[ApiCall]) -> Path:
    wb = Workbook()
    ws = wb.active
    ws.title = "接口明细"
    ws.append(
        [
            "编号",
            "来源文件",
            "行号",
            "所在函数",
            "请求方法",
            "接口表达式",
            "解析后接口",
            "参数键",
            "参数表达式",
            "备注",
        ]
    )
    for idx, call in enumerate(calls, 1):
        ws.append(
            [
                idx,
                call.file_path,
                call.line_no,
                call.func_name,
                call.http_method,
                call.url_expr,
                call.resolved_url,
                call.data_keys,
                call.data_expr,
                call.note,
            ]
        )
    add_header_style(ws)
    autosize(ws)

    unique_map: Dict[Tuple[str, str], List[ApiCall]] = defaultdict(list)
    for call in calls:
        unique_map[(call.http_method, call.resolved_url or call.url_expr)].append(call)

    ws2 = wb.create_sheet("接口去重")
    ws2.append(["编号", "请求方法", "接口", "调用次数", "来源文件数", "来源文件", "备注"])
    for idx, ((method, endpoint), items) in enumerate(sorted(unique_map.items(), key=lambda x: (x[0][1], x[0][0])), 1):
        files = sorted({item.file_path for item in items})
        notes = "含运行时拼接" if any(item.note for item in items) else ""
        ws2.append([idx, method, endpoint, len(items), len(files), "\n".join(files), notes])
    add_header_style(ws2)
    autosize(ws2)

    ws3 = wb.create_sheet("统计")
    ws3.append(["指标", "值"])
    ws3.append(["扫描文件数", len({c.file_path for c in calls})])
    ws3.append(["接口调用总数", len(calls)])
    ws3.append(["去重后接口数", len(unique_map)])
    ws3.append(["主要基础路径", "/yuqing-Toolkits-New/jsonNew.asmx/"])
    ws3.append(["生成时间", "自动生成"])
    add_header_style(ws3)
    autosize(ws3)

    wb.save(OUTPUT)
    return OUTPUT


def main() -> None:
    calls = collect_calls()
    calls.sort(key=lambda c: (c.file_path, c.line_no))
    output = write_workbook(calls)
    print(f"Generated: {output}")
    print(f"Calls: {len(calls)}")
    unique = {(c.http_method, c.resolved_url or c.url_expr) for c in calls}
    print(f"Unique: {len(unique)}")


if __name__ == "__main__":
    main()
