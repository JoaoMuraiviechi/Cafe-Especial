$(document).ready(function(){
    $('#carousel-cafe').slick({
        autoplay: true,
        arrows: false
    });

    $('.menu-hamburguer').click(function() {
        $('nav').slideToggle();
    })

$('#telefone').mask('(00) 00000-0000');

    $('#nome').attr('placeholder', 'seu nome');
    $('#telefone').attr('placeholder', '(21) 91234-5678');
    $('#email').attr('placeholder', 'exemplo@gmail.com');
    $('#mensagem').attr('placeholder', 'Digite sua mensagem');

    $('form').validate({
        rules: {
            nome: {
                required: true
            },
            telefone: {
                required: true
            },
            email: {
                required: true,
                email: true
            },
            mensagem: {
                required: true
            },
            veiculoDeInteresse: {
                required: false
            }
        }, 
        messages: {
            nome: 'Por favor, insira seu nome',
            telefone: 'Por favor, insira seu telefone',
            email: 'Por favor, insira um e-mail válido',
            mensagem: 'Por favor, insira uma mensagem' 
            
        },
        submitHandler: function(form){
            console.log(form);
        },
        invalidHandler: function(evento, validador) {
                let camposIncorretos = validador.numberOfInvalids();
                if(camposIncorretos){
                alert(`Existem ${camposIncorretos} campos incorretos`);
            }
        }
    })

    $('.lista-cafe button').click(function() {
        const destino = $('#contato');
        const nomeCafe = $(this).parent().find('h3').text();

        $('#cafe-interesse').val(nomeCafe);

        $('html').animate({
            scrollTop: destino.offset().top
        }, 1000)
    })

    $('nav a').on('click', function(e) {
    e.preventDefault();

    const destino = $(this).attr('href');
    $('html, body').animate({
        scrollTop: $(destino).offset().top
    }, 1000)
    })
    });