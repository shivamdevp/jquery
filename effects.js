
 /*
// JS vs Jquery
            var a = document.getElementById("call");
            a.onclick=function(){
                a.style.display="none";
            }
            
            jQuery(document).ready(function(){
                    jQuery("#call").click(function(){
                        jQuery(this).hide();
                    });
                });

                
                */

$(document).ready(function(){
    $("#call").click(function(){
        $("#call").hide(2000);
    });
});

$(document).ready(function(){
    $("#img").click(function(){
        $("#fourth").hide(1000,function(){
        alert("suceesfully hide");
        });
    });   
});

$(document).ready(function(){
    $("#first").show(1010,function(){
        $("#second").show(1010,function(){
            $("#third").show(1010,function(){
            });
        });
    });
});
                
               
$(document).ready(function(){
    $("#maa").click(function(){
        $("#m").toggle(1000,function(){   
             $("#a").toggle(1000,function(){  
                 $("#a2").toggle(1000,function(){
                    if($("#maa").html()=="Hide Text"){
                        $("#maa").html("Show Text");
                    } else{ $("#maa").html("Hide Text");
                        
                    } 
        });  
        }); 
        });
    });
});
/*
$(document).ready(function(){
    $("#modal_bg_black").fadeIn(1000);
    $("#modal_box").animate({"top":"120px"},1000,);
    $("#modal_bg_black").click(function(){
        $("#modal_box").animate({"top":"-800px"},1000,);
        $("#modal_bg_black").fadeOut(1000);
    });
});

*/

$(document).ready(function(){
    $("#accodian_heading").click(function(){
        $("#accordian_para").slideToggle(1000); 
    });
    $(".h3_accordian").click(function(){
        $(".para_accordian").slideToggle(1000);
     });
});

/* - Methods
var a=$(".html-method").html();
alert(a);
$(".html-method").html("welcome home");
var b=$(".attr-method").attr("align");
alert(b);
*/

// $(".attr-method").attr("align","left");

// $(".attr-method").removeAttr("align","center");
/*  
$(".btn").click(function(){
    var a= $("input").val(); 
    alert(a);
});

   $(".btn").click(function(){
    $("input").val("anikit"); }); 
*/

     
                