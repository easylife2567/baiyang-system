(function attachOverviewData(global) {
  const readOverviewDataUrl = () =>
    global.npolOverviewDataUrl || '../assets/data/npol/overview.mock.json';

  const fetchOverviewData = async (fetchImpl) => {
    const requester = fetchImpl || global.fetch.bind(global);
    const response = await requester(readOverviewDataUrl());

    if (!response.ok) {
      throw new Error(`Failed to load overview data: ${response.status}`);
    }

    return response.json();
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { fetchOverviewData, readOverviewDataUrl };
  }

  global.npolOverviewData = { fetchOverviewData, readOverviewDataUrl };
})(typeof window !== 'undefined' ? window : globalThis);
