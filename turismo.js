const ConfigTrabalho = {
    baixadaCentro: [-24.01567848718767, -46.41994233800129],
    zoomPadrao: 11,
    
    pontos: [

        {
            nome: "Palácio das Artes (PDA)",
            cidade: "Praia Grande",
            coordenadas: [-23.999324846205237, -46.41195648716572],
            descricao: "<b>O que tem:</b> Complexo cultural com teatro para 600 pessoas, galeria de artes visuais e o Museu da Cidade.<br><b>O que fazer:</b> Assistir a peças teatrais, concertos e visitar exposições históricas locais.<br><b>Por que visitar:</b> É o principal polo cultural da cidade e possui uma arquitetura moderna impressionante."
        },
        {
            nome: "Fortaleza de Itaipu",
            cidade: "Praia Grande",
            coordenadas: [-24.02907907971571, -46.39830496835213],
            descricao: "<b>O que tem:</b> Uma base militar histórica construída em 1902 que marca o nascimento de Praia Grande.<br><b>O que fazer:</b> Fazer visitas guiadas para conhecer os canhões históricos e caminhar em meio à Mata Atlântica.<br><b>Por que visitar:</b> Oferece uma das vistas panorâmicas mais bonitas de toda a entrada da Baía de Santos."
        },
        {
            nome: "Parque Ézio Dall'Acqua (Portinho)",
            cidade: "Praia Grande",
            coordenadas: [-23.990306415548346, -46.40542317754714],
            descricao: "<b>O que tem:</b> Área de lazer à beira dos manguezais com quiosques, churrasqueiras, parquinhos e píer de pesca.<br><b>O que fazer:</b> Fazer um churrasco em família, andar de pedalinho e praticar pesca esportiva.<br><b>Por que visitar:</b> Excelente para quem busca contato direto com a natureza e um dia de descanso ao ar livre."
        },

        {
            nome: "Aquário Municipal de Santos",
            cidade: "Santos",
            coordenadas: [-23.9859526003276, -46.308125576060434],
            descricao: "<b>O que tem:</b> O aquário mais antigo do Brasil, com dezenas de tanques que abrigam centenas de espécies marinhas.<br><b>O que fazer:</b> Observar pinguins, tubarões, raias e aprender sobre a preservação dos oceanos.<br><b>Por que visitar:</b> É o parque mais visitado da cidade e um passeio clássico e educativo para todas as idades."
        },
        {
            nome: "Museu do Café (Centro Histórico)",
            cidade: "Santos",
            coordenadas: [-23.92842960573182, -46.320194635185516],
            descricao: "<b>O que tem:</b> Sediado no antigo prédio da Bolsa Oficial de Café, com arquitetura imponente, vitrais e esculturas.<br><b>O que fazer:</b> Conhecer a história do grão no Brasil, ver ferramentas antigas e degustar cafés premiados na cafeteria.<br><b>Por que visitar:</b> É fundamental para entender a riqueza e o desenvolvimento econômico do nosso estado e país."
        },
        {
            nome: "Bonde Turístico de Santos",
            cidade: "Santos",
            coordenadas: [-23.930794120402183, -46.333369348681316],
            descricao: "<b>O que tem:</b> Veículos originais dos séculos XIX e XX que circulam pelas ruas históricas da cidade.<br><b>O que fazer:</b> Fazer uma viagem no tempo em um passeio guiado por guias locais contando curiosidades do passado.<br><b>Por que visitar:</b> Uma oportunidade única de ver de perto os principais monumentos e prédios restaurados do Centro Histórico."
        },

        {
            nome: "Teleférico e Morro da Asa Delta",
            cidade: "São Vicente",
            coordenadas: [-23.970720479393027, -46.366449676637416],
            descricao: "<b>O que tem:</b> Um teleférico que liga a praia do Itararé ao topo do Morro do Voturuá.<br><b>O que fazer:</b> Subir de teleférico, observar os saltos de asa delta e parapente e curtir o mirante.<br><b>Por que visitar:</b> Proporciona o visual panorâmico mais espetacular de São Vicente, Santos e Praia Grande juntas."
        },
        {
            nome: "Marco Padrão e Biquinha de Anchieta",
            cidade: "São Vicente",
            coordenadas: [-23.972151808444927, -46.38450334454248],
            descricao: "<b>O que tem:</b> Monumentos que celebram a fundação da primeira vila do Brasil e a histórica fonte de água doce.<br><b>O que fazer:</b> Visitar os painéis de azulejos, beber da água da fonte e experimentar os famosos doces da biquinha.<br><b>Por que visitar:</b> É um marco histórico nacional indispensável para quem quer conhecer as origens da colonização do Brasil."
        },

        {
            nome: "Acqua Mundo",
            cidade: "Guarujá",
            coordenadas: [-23.986895822249075, -46.231903045416026],
            descricao: "<b>O que tem:</b> Um dos maiores aquários da América do Sul, localizado na Praia da Enseada.<br><b>O que fazer:</b> Ver de perto piranhas, lobos-marinhos, pinguins e o enorme tanque oceânico de 800 mil litros.<br><b>Por que visitar:</b> Destaca-se pela enorme variedade de habitats recriados e pela oportunidade de ver animais exóticos."
        },
        {
            nome: "Mirante do Morro da Campina (Maluf)",
            cidade: "Guarujá",
            coordenadas: [-23.994666528520003, -46.24910840123514],
            descricao: "<b>O que tem:</b> Um morro que divide as famosas praias de Pitangueiras e Enseada.<br><b>O que fazer:</b> Tirar fotos incríveis nas passarelas de vidro instaladas recentemente e assistir ao pôr do sol.<br><b>Por que visitar:</b> É o cartão-postal geográfico do Guarujá e dá uma noção exata da beleza da orla da cidade."
        }
    ]
};


let meuMapa = null;
let marcadorUsuario = null;
let coordsSalvas = null;

const cardStatus = document.getElementById('geo-status');
const textoStatus = document.getElementById('status-text');
const btnRecenter = document.getElementById('btn-recenter');

function iniciarApp() {
    meuMapa = L.map('mapa').setView(ConfigTrabalho.baixadaCentro, ConfigTrabalho.zoomPadrao);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(meuMapa);

    ConfigTrabalho.pontos.forEach(ponto => {
        L.marker(ponto.coordenadas)
            .addTo(meuMapa)
            .bindPopup(`<h3>${ponto.nome}</h3><p>${ponto.descricao}</p>`);
    });
}

window.onload = iniciarApp;