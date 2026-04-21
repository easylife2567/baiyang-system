// JavaScript Document
(function($){
    var goToTopTime;
    $.fn.goToTop=function(options){
        var opts = $.extend({},$.fn.goToTop.def,options);
        var $window=$(window);
        $body = (window.opera) ? (document.compatMode == "CSS1Compat" ? $('html') : $('body')) : $('html,body'); // opera fix
        //$(this).hide();
        var $this=$(this);
        clearTimeout(goToTopTime);
        goToTopTime=setTimeout(function(){
            var shouldvisible=( $window.scrollTop() >= opts.startline )? true : false;
            if (shouldvisible){
                $this.stop().fadeIn(500);
            }else{
                $this.stop().fadeOut(500);
            }
        }, 50);

        $(this).click(function(event){
            $body.stop().animate( { scrollTop: $(opts.targetObg).offset().top}, opts.duration);
            $(this).blur();
            event.preventDefault();
            event.stopPropagation();
        });
    };

    $.fn.goToTop.def={
        startline:30,//出现回到顶部按钮的滚动条scrollTop距离
        duration:200,//回到顶部的速度时间
        targetObg:"body"//目标位置
    };
})(jQuery);
$(function(){
    $('<a href="javascript:void(0);" id="backToTop" class="backToTop" title="返回顶部">返回顶部</a>').appendTo("body");
    $("#backToTop").goToTop();
    $(window).bind('scroll resize', function() {
        $("#backToTop").goToTop();
    });
});