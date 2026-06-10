$(document).ready(function () {
    $('p').click(function () {
        $(this).hide();
    });
   // $('#second').click();
  // $('.odd').click();
  //$('#sam').hide(1000, function(){

 // });
  // $('#sam').show(1000, function(){
    
 // });
   $('#but').click(function(){
    //$('#sam').toggle(1000);
    $('#sam').fadeToggle(3000)
    $('#sam').slideUP(1000)
     $('#sam').slideDown(1000)
      $('#sam').slideToggle(1000)
   })
  //animate function 
  // opacity : it means font taxt will blur little bit 

  //$('#sam').animate({
    //opacity:0.3,
    //height: '150px',
    //width:'350px'
  //}, 2000)

  $('#sam').animate({opacity:0.3},4000)
   $('#sam').animate({opacity:0.9},1000)
    $('#sam').animate({width: '350px'},12000)

    $('#ta').val('my name is sachin')
    $('#imp').val('samip')

$('#sam').css('background-color','red')

$.get('https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js', function(data, status){alert(data);})
$.get('https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js', function(data, status){alert(data);})

$.post('https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js',
{name:'sam', channel: 'this is my value'},
function(data, status){alert(status)});


});                               