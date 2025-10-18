
let music =   $("audio")[0],
 musicIcon = $("nav .container-fluid .music i");

$("nav .container-fluid .music").click(function(){
  if(music.paused){
    music.play();
    musicIcon.removeClass("fa-music").addClass("fa-stop");
  }else{
    music.pause();
    musicIcon.removeClass("fa-stop").addClass("fa-music");
  }
});

  music.addEventListener("ended", function(){
    musicIcon.removeClass("fa-stop").addClass("fa-music");
  });




$("#Home #Messages .message img").hover(
    function(){
    $("#Home .clock").addClass("hide");
    $("#Home .clock").removeClass("show");
} ,
function(){
    $("#Home .clock").addClass("show");
    $("#Home .clock").removeClass("hide");
}
);

$("#Home #Instructions .btn button").click( function(){
    $("#Home #Instructions .layout").addClass("show");
    $("#Home #Instructions .layout .row .part").addClass("show");
    $("#Home #Instructions .btn button").addClass("d-none");
    $("#Home #Instructions .ourPlace").addClass("d-none");
})

$("#Home #Instructions .layout .back").click(function(){
        $("#Home #Instructions .layout").removeClass("show");
    $("#Home #Instructions .btn button").removeClass("d-none");
    $("#Home #Instructions .ourPlace").removeClass("d-none");
});

$("nav ul li a").click (function(e){
    e.stopPropagation();
  localStorage.activeLink = this.href;
});

$("nav ul li a").each(function(){
  if(this.href === localStorage.activeLink){
    $("nav ul li a.active").removeClass("active");
    $(this).addClass("active");
  }
});
