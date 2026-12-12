// Todo o conteúdo do site fica aqui. A ordem das listas é a ordem na tela.
const DADOS = {
 "curso": "Ensino Médio Integrado ao Técnico em Desenvolvimento de Sistemas",
 "integrantes": [
  "DANIEL BRAGA GOMES",
  "MOYSES DA SILVA RIBEIRO",
  "FRANK ELIEL DA SILVA SANTOS",
  "MIGUEL GONCALVES LIMA DE JESUS",
  "JOSE GUILHERME SANTOS GOMES",
  "KAUE HENRIQUE LIMA SANTOS",
  "JOAO LEONARDO NUNES SANTOS",
  "FLAVIA LETICIA SILVA OLIVEIRA",
  "ANTONIO LUCAS FRANCA SANTANA",
  "FABRICIA MANOELLE MATOS DE OLIVEIRA",
  "KESLLEM MARY DOS SANTOS CARDOSO DE OLIVEIRA",
  "FELIPPE MATHEUS SANTOS CRUZ",
  "LARISSA SILVA BARROS",
  "LAYSSA SILVA BARROS",
  "JULIA VICTORIA SANTOS SANTANA",
  "JONATAS WANDERLEY CRUZ DOS SANTOS",
  "DAVI YOHAN DE AQUINO LIMA"
 ],
 "secoes": [
  {
   "id": "home",
   "tipo": "home",
   "menu": "Home",
   "texto": "Somos a turma que aprendeu a programar enquanto aprendia a conviver. Aqui ficam os dias que queremos lembrar.",
   "fotos": [
    {
     "src": "assets/images/home/01.webp",
     "mini": "assets/images/home/01-mini.webp",
     "w": 2000,
     "h": 1500
    },
    {
     "src": "assets/images/home/02.webp",
     "mini": "assets/images/home/02-mini.webp",
     "w": 1600,
     "h": 1200
    }
   ]
  },
  {
   "id": "inicio",
   "tipo": "inicio",
   "menu": "Início",
   "titulo": "Onde tudo começou",
   "texto": "Em 2024 chegamos ao SENAI sem saber muito bem o que esperar. Havia rostos novos, nomes para decorar e um curso inteiro pela frente.\nNo começo cada um ficava mais no seu canto. Vieram as primeiras aulas, os primeiros trabalhos em grupo, as primeiras risadas. Quando percebemos, já éramos uma turma, e ali começava uma história de três anos.",
   "fotos": [
    {
     "src": "assets/images/inicio/01.webp",
     "mini": "assets/images/inicio/01-mini.webp",
     "w": 1600,
     "h": 1200
    },
    {
     "src": "assets/images/inicio/02.webp",
     "mini": "assets/images/inicio/02-mini.webp",
     "w": 960,
     "h": 1280
    }
   ]
  },
  {
   "id": "ano1",
   "tipo": "ano",
   "numero": 1,
   "menu": "1º ano",
   "titulo": "Primeiro ano",
   "texto": "As primeiras descobertas.",
   "subs": [
    {
     "id": "curso",
     "titulo": "Curso",
     "descricao": "",
     "fotos": [
      {
       "src": "assets/images/ano1/curso/01.webp",
       "mini": "assets/images/ano1/curso/01-mini.webp",
       "w": 1280,
       "h": 961
      },
      {
       "src": "assets/images/ano1/curso/02.webp",
       "mini": "assets/images/ano1/curso/02-mini.webp",
       "w": 1280,
       "h": 960
      },
      {
       "src": "assets/images/ano1/curso/03.webp",
       "mini": "assets/images/ano1/curso/03-mini.webp",
       "w": 960,
       "h": 1280
      },
      {
       "src": "assets/images/ano1/curso/04.webp",
       "mini": "assets/images/ano1/curso/04-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano1/curso/05.webp",
       "mini": "assets/images/ano1/curso/05-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano1/curso/06.webp",
       "mini": "assets/images/ano1/curso/06-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano1/curso/07.webp",
       "mini": "assets/images/ano1/curso/07-mini.webp",
       "w": 1200,
       "h": 1600
      }
     ]
    },
    {
     "id": "dia-a-dia",
     "titulo": "Dia a dia",
     "descricao": "",
     "fotos": [
      {
       "src": "assets/images/ano1/dia-a-dia/01.webp",
       "mini": "assets/images/ano1/dia-a-dia/01-mini.webp",
       "w": 1280,
       "h": 1234
      },
      {
       "src": "assets/images/ano1/dia-a-dia/02.webp",
       "mini": "assets/images/ano1/dia-a-dia/02-mini.webp",
       "w": 1280,
       "h": 961
      },
      {
       "src": "assets/images/ano1/dia-a-dia/03.mp4",
       "video": true,
       "w": 9,
       "h": 16
      },
      {
       "src": "assets/images/ano1/dia-a-dia/04.webp",
       "mini": "assets/images/ano1/dia-a-dia/04-mini.webp",
       "w": 900,
       "h": 1600
      },
      {
       "src": "assets/images/ano1/dia-a-dia/05.webp",
       "mini": "assets/images/ano1/dia-a-dia/05-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano1/dia-a-dia/06.webp",
       "mini": "assets/images/ano1/dia-a-dia/06-mini.webp",
       "w": 1600,
       "h": 900
      },
      {
       "src": "assets/images/ano1/dia-a-dia/07.webp",
       "mini": "assets/images/ano1/dia-a-dia/07-mini.webp",
       "w": 720,
       "h": 1280
      },
      {
       "src": "assets/images/ano1/dia-a-dia/08.webp",
       "mini": "assets/images/ano1/dia-a-dia/08-mini.webp",
       "w": 720,
       "h": 1280
      },
      {
       "src": "assets/images/ano1/dia-a-dia/09.webp",
       "mini": "assets/images/ano1/dia-a-dia/09-mini.webp",
       "w": 1280,
       "h": 962
      },
      {
       "src": "assets/images/ano1/dia-a-dia/10.webp",
       "mini": "assets/images/ano1/dia-a-dia/10-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano1/dia-a-dia/11.webp",
       "mini": "assets/images/ano1/dia-a-dia/11-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano1/dia-a-dia/12.webp",
       "mini": "assets/images/ano1/dia-a-dia/12-mini.webp",
       "w": 900,
       "h": 1600
      },
      {
       "src": "assets/images/ano1/dia-a-dia/13.webp",
       "mini": "assets/images/ano1/dia-a-dia/13-mini.webp",
       "w": 900,
       "h": 1600
      },
      {
       "src": "assets/images/ano1/dia-a-dia/14.webp",
       "mini": "assets/images/ano1/dia-a-dia/14-mini.webp",
       "w": 1600,
       "h": 1200
      },
      {
       "src": "assets/images/ano1/dia-a-dia/15.webp",
       "mini": "assets/images/ano1/dia-a-dia/15-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano1/dia-a-dia/16.webp",
       "mini": "assets/images/ano1/dia-a-dia/16-mini.webp",
       "w": 960,
       "h": 1280
      },
      {
       "src": "assets/images/ano1/dia-a-dia/17.webp",
       "mini": "assets/images/ano1/dia-a-dia/17-mini.webp",
       "w": 1280,
       "h": 960
      },
      {
       "src": "assets/images/ano1/dia-a-dia/18.webp",
       "mini": "assets/images/ano1/dia-a-dia/18-mini.webp",
       "w": 960,
       "h": 1280
      },
      {
       "src": "assets/images/ano1/dia-a-dia/19.webp",
       "mini": "assets/images/ano1/dia-a-dia/19-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano1/dia-a-dia/20.webp",
       "mini": "assets/images/ano1/dia-a-dia/20-mini.webp",
       "w": 720,
       "h": 1280
      }
     ]
    },
    {
     "id": "trabalhos",
     "titulo": "Trabalhos",
     "descricao": "",
     "fotos": [
      {
       "src": "assets/images/ano1/trabalhos/01.webp",
       "mini": "assets/images/ano1/trabalhos/01-mini.webp",
       "w": 1280,
       "h": 720
      },
      {
       "src": "assets/images/ano1/trabalhos/02.webp",
       "mini": "assets/images/ano1/trabalhos/02-mini.webp",
       "w": 1280,
       "h": 960
      },
      {
       "src": "assets/images/ano1/trabalhos/03.webp",
       "mini": "assets/images/ano1/trabalhos/03-mini.webp",
       "w": 960,
       "h": 1280
      },
      {
       "src": "assets/images/ano1/trabalhos/04.webp",
       "mini": "assets/images/ano1/trabalhos/04-mini.webp",
       "w": 960,
       "h": 1280
      },
      {
       "src": "assets/images/ano1/trabalhos/05.webp",
       "mini": "assets/images/ano1/trabalhos/05-mini.webp",
       "w": 960,
       "h": 1280
      }
     ]
    }
   ]
  },
  {
   "id": "ano2",
   "tipo": "ano",
   "numero": 2,
   "menu": "2º ano",
   "titulo": "Segundo ano",
   "texto": "A turma ganha ritmo.",
   "subs": [
    {
     "id": "curso",
     "titulo": "Curso",
     "descricao": "",
     "fotos": [
      {
       "src": "assets/images/ano2/curso/01.webp",
       "mini": "assets/images/ano2/curso/01-mini.webp",
       "w": 900,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/curso/02.webp",
       "mini": "assets/images/ano2/curso/02-mini.webp",
       "w": 649,
       "h": 1170
      },
      {
       "src": "assets/images/ano2/curso/03.webp",
       "mini": "assets/images/ano2/curso/03-mini.webp",
       "w": 960,
       "h": 1280
      },
      {
       "src": "assets/images/ano2/curso/04.webp",
       "mini": "assets/images/ano2/curso/04-mini.webp",
       "w": 1600,
       "h": 1200
      },
      {
       "src": "assets/images/ano2/curso/05.webp",
       "mini": "assets/images/ano2/curso/05-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/curso/06.webp",
       "mini": "assets/images/ano2/curso/06-mini.webp",
       "w": 1200,
       "h": 1600
      }
     ]
    },
    {
     "id": "dia-a-dia",
     "titulo": "Dia a dia",
     "descricao": "",
     "fotos": [
      {
       "src": "assets/images/ano2/dia-a-dia/01.webp",
       "mini": "assets/images/ano2/dia-a-dia/01-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/dia-a-dia/02.webp",
       "mini": "assets/images/ano2/dia-a-dia/02-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/dia-a-dia/03.webp",
       "mini": "assets/images/ano2/dia-a-dia/03-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/dia-a-dia/04.webp",
       "mini": "assets/images/ano2/dia-a-dia/04-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/dia-a-dia/05.webp",
       "mini": "assets/images/ano2/dia-a-dia/05-mini.webp",
       "w": 960,
       "h": 1280
      },
      {
       "src": "assets/images/ano2/dia-a-dia/06.webp",
       "mini": "assets/images/ano2/dia-a-dia/06-mini.webp",
       "w": 1280,
       "h": 960
      },
      {
       "src": "assets/images/ano2/dia-a-dia/07.webp",
       "mini": "assets/images/ano2/dia-a-dia/07-mini.webp",
       "w": 1204,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/dia-a-dia/08.webp",
       "mini": "assets/images/ano2/dia-a-dia/08-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/dia-a-dia/09.webp",
       "mini": "assets/images/ano2/dia-a-dia/09-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/dia-a-dia/10.webp",
       "mini": "assets/images/ano2/dia-a-dia/10-mini.webp",
       "w": 1600,
       "h": 1200
      },
      {
       "src": "assets/images/ano2/dia-a-dia/11.webp",
       "mini": "assets/images/ano2/dia-a-dia/11-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/dia-a-dia/12.webp",
       "mini": "assets/images/ano2/dia-a-dia/12-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/dia-a-dia/13.webp",
       "mini": "assets/images/ano2/dia-a-dia/13-mini.webp",
       "w": 1600,
       "h": 1200
      },
      {
       "src": "assets/images/ano2/dia-a-dia/14.webp",
       "mini": "assets/images/ano2/dia-a-dia/14-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/dia-a-dia/15.webp",
       "mini": "assets/images/ano2/dia-a-dia/15-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/dia-a-dia/16.webp",
       "mini": "assets/images/ano2/dia-a-dia/16-mini.webp",
       "w": 960,
       "h": 1280
      }
     ]
    },
    {
     "id": "mundo-senai",
     "titulo": "Mundo Senai",
     "descricao": "",
     "fotos": [
      {
       "src": "assets/images/ano2/mundo-senai/01.webp",
       "mini": "assets/images/ano2/mundo-senai/01-mini.webp",
       "w": 1600,
       "h": 1200
      },
      {
       "src": "assets/images/ano2/mundo-senai/02.webp",
       "mini": "assets/images/ano2/mundo-senai/02-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/mundo-senai/03.webp",
       "mini": "assets/images/ano2/mundo-senai/03-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/mundo-senai/04.webp",
       "mini": "assets/images/ano2/mundo-senai/04-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/mundo-senai/05.webp",
       "mini": "assets/images/ano2/mundo-senai/05-mini.webp",
       "w": 1600,
       "h": 1200
      },
      {
       "src": "assets/images/ano2/mundo-senai/06.webp",
       "mini": "assets/images/ano2/mundo-senai/06-mini.webp",
       "w": 1200,
       "h": 1600
      }
     ]
    },
    {
     "id": "sala-de-aula",
     "titulo": "Sala de Aula",
     "descricao": "",
     "fotos": [
      {
       "src": "assets/images/ano2/sala-de-aula/01.webp",
       "mini": "assets/images/ano2/sala-de-aula/01-mini.webp",
       "w": 1280,
       "h": 960
      },
      {
       "src": "assets/images/ano2/sala-de-aula/02.webp",
       "mini": "assets/images/ano2/sala-de-aula/02-mini.webp",
       "w": 1280,
       "h": 960
      },
      {
       "src": "assets/images/ano2/sala-de-aula/03.webp",
       "mini": "assets/images/ano2/sala-de-aula/03-mini.webp",
       "w": 961,
       "h": 1280
      },
      {
       "src": "assets/images/ano2/sala-de-aula/04.webp",
       "mini": "assets/images/ano2/sala-de-aula/04-mini.webp",
       "w": 960,
       "h": 1280
      },
      {
       "src": "assets/images/ano2/sala-de-aula/05.webp",
       "mini": "assets/images/ano2/sala-de-aula/05-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/sala-de-aula/06.webp",
       "mini": "assets/images/ano2/sala-de-aula/06-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/sala-de-aula/07.webp",
       "mini": "assets/images/ano2/sala-de-aula/07-mini.webp",
       "w": 960,
       "h": 1280
      },
      {
       "src": "assets/images/ano2/sala-de-aula/08.webp",
       "mini": "assets/images/ano2/sala-de-aula/08-mini.webp",
       "w": 960,
       "h": 1280
      },
      {
       "src": "assets/images/ano2/sala-de-aula/09.webp",
       "mini": "assets/images/ano2/sala-de-aula/09-mini.webp",
       "w": 1600,
       "h": 1200
      },
      {
       "src": "assets/images/ano2/sala-de-aula/10.webp",
       "mini": "assets/images/ano2/sala-de-aula/10-mini.webp",
       "w": 1600,
       "h": 1200
      },
      {
       "src": "assets/images/ano2/sala-de-aula/11.webp",
       "mini": "assets/images/ano2/sala-de-aula/11-mini.webp",
       "w": 1280,
       "h": 960
      },
      {
       "src": "assets/images/ano2/sala-de-aula/12.webp",
       "mini": "assets/images/ano2/sala-de-aula/12-mini.webp",
       "w": 900,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/sala-de-aula/13.webp",
       "mini": "assets/images/ano2/sala-de-aula/13-mini.webp",
       "w": 900,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/sala-de-aula/14.webp",
       "mini": "assets/images/ano2/sala-de-aula/14-mini.webp",
       "w": 1600,
       "h": 1200
      },
      {
       "src": "assets/images/ano2/sala-de-aula/15.webp",
       "mini": "assets/images/ano2/sala-de-aula/15-mini.webp",
       "w": 1600,
       "h": 1200
      },
      {
       "src": "assets/images/ano2/sala-de-aula/16.webp",
       "mini": "assets/images/ano2/sala-de-aula/16-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/sala-de-aula/17.webp",
       "mini": "assets/images/ano2/sala-de-aula/17-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/sala-de-aula/18.webp",
       "mini": "assets/images/ano2/sala-de-aula/18-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/sala-de-aula/19.webp",
       "mini": "assets/images/ano2/sala-de-aula/19-mini.webp",
       "w": 1200,
       "h": 1600
      }
     ]
    },
    {
     "id": "sao-joao",
     "titulo": "São João",
     "descricao": "",
     "fotos": [
      {
       "src": "assets/images/ano2/sao-joao/01.webp",
       "mini": "assets/images/ano2/sao-joao/01-mini.webp",
       "w": 1280,
       "h": 961
      },
      {
       "src": "assets/images/ano2/sao-joao/02.webp",
       "mini": "assets/images/ano2/sao-joao/02-mini.webp",
       "w": 960,
       "h": 1280
      },
      {
       "src": "assets/images/ano2/sao-joao/03.webp",
       "mini": "assets/images/ano2/sao-joao/03-mini.webp",
       "w": 960,
       "h": 1280
      }
     ]
    },
    {
     "id": "visita-ufs",
     "titulo": "Visita UFS",
     "descricao": "",
     "fotos": [
      {
       "src": "assets/images/ano2/visita-ufs/01.webp",
       "mini": "assets/images/ano2/visita-ufs/01-mini.webp",
       "w": 960,
       "h": 1280
      },
      {
       "src": "assets/images/ano2/visita-ufs/02.webp",
       "mini": "assets/images/ano2/visita-ufs/02-mini.webp",
       "w": 960,
       "h": 1280
      },
      {
       "src": "assets/images/ano2/visita-ufs/03.webp",
       "mini": "assets/images/ano2/visita-ufs/03-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/visita-ufs/04.webp",
       "mini": "assets/images/ano2/visita-ufs/04-mini.webp",
       "w": 1125,
       "h": 2000
      },
      {
       "src": "assets/images/ano2/visita-ufs/05.webp",
       "mini": "assets/images/ano2/visita-ufs/05-mini.webp",
       "w": 1125,
       "h": 2000
      },
      {
       "src": "assets/images/ano2/visita-ufs/06.webp",
       "mini": "assets/images/ano2/visita-ufs/06-mini.webp",
       "w": 1125,
       "h": 2000
      },
      {
       "src": "assets/images/ano2/visita-ufs/07.webp",
       "mini": "assets/images/ano2/visita-ufs/07-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano2/visita-ufs/08.webp",
       "mini": "assets/images/ano2/visita-ufs/08-mini.webp",
       "w": 1200,
       "h": 1600
      }
     ]
    }
   ]
  },
  {
   "id": "ano3",
   "tipo": "ano",
   "numero": 3,
   "menu": "3º ano",
   "titulo": "Terceiro ano",
   "texto": "O último capítulo.",
   "subs": [
    {
     "id": "curso",
     "titulo": "Curso",
     "descricao": "",
     "fotos": [
      {
       "src": "assets/images/ano3/curso/01.webp",
       "mini": "assets/images/ano3/curso/01-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano3/curso/02.webp",
       "mini": "assets/images/ano3/curso/02-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano3/curso/03.webp",
       "mini": "assets/images/ano3/curso/03-mini.webp",
       "w": 1280,
       "h": 720
      },
      {
       "src": "assets/images/ano3/curso/04.webp",
       "mini": "assets/images/ano3/curso/04-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano3/curso/05.webp",
       "mini": "assets/images/ano3/curso/05-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano3/curso/06.webp",
       "mini": "assets/images/ano3/curso/06-mini.webp",
       "w": 900,
       "h": 1600
      },
      {
       "src": "assets/images/ano3/curso/07.webp",
       "mini": "assets/images/ano3/curso/07-mini.webp",
       "w": 960,
       "h": 1280
      },
      {
       "src": "assets/images/ano3/curso/08.webp",
       "mini": "assets/images/ano3/curso/08-mini.webp",
       "w": 1512,
       "h": 1134
      },
      {
       "src": "assets/images/ano3/curso/09.webp",
       "mini": "assets/images/ano3/curso/09-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano3/curso/10.webp",
       "mini": "assets/images/ano3/curso/10-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano3/curso/11.webp",
       "mini": "assets/images/ano3/curso/11-mini.webp",
       "w": 1134,
       "h": 1512
      },
      {
       "src": "assets/images/ano3/curso/12.webp",
       "mini": "assets/images/ano3/curso/12-mini.webp",
       "w": 1200,
       "h": 1600
      }
     ]
    },
    {
     "id": "debates-geografia",
     "titulo": "Debates Geografia",
     "descricao": "",
     "fotos": [
      {
       "src": "assets/images/ano3/debates-geografia/01.webp",
       "mini": "assets/images/ano3/debates-geografia/01-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano3/debates-geografia/02.webp",
       "mini": "assets/images/ano3/debates-geografia/02-mini.webp",
       "w": 1080,
       "h": 1106
      },
      {
       "src": "assets/images/ano3/debates-geografia/03.webp",
       "mini": "assets/images/ano3/debates-geografia/03-mini.webp",
       "w": 887,
       "h": 1075
      }
     ]
    },
    {
     "id": "dia-a-dia",
     "titulo": "Dia a dia",
     "descricao": "",
     "fotos": [
      {
       "src": "assets/images/ano3/dia-a-dia/01.webp",
       "mini": "assets/images/ano3/dia-a-dia/01-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano3/dia-a-dia/02.webp",
       "mini": "assets/images/ano3/dia-a-dia/02-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano3/dia-a-dia/03.webp",
       "mini": "assets/images/ano3/dia-a-dia/03-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano3/dia-a-dia/04.webp",
       "mini": "assets/images/ano3/dia-a-dia/04-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano3/dia-a-dia/05.webp",
       "mini": "assets/images/ano3/dia-a-dia/05-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano3/dia-a-dia/06.webp",
       "mini": "assets/images/ano3/dia-a-dia/06-mini.webp",
       "w": 1600,
       "h": 1200
      },
      {
       "src": "assets/images/ano3/dia-a-dia/07.webp",
       "mini": "assets/images/ano3/dia-a-dia/07-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano3/dia-a-dia/08.webp",
       "mini": "assets/images/ano3/dia-a-dia/08-mini.webp",
       "w": 1600,
       "h": 1200
      },
      {
       "src": "assets/images/ano3/dia-a-dia/09.webp",
       "mini": "assets/images/ano3/dia-a-dia/09-mini.webp",
       "w": 900,
       "h": 1600
      },
      {
       "src": "assets/images/ano3/dia-a-dia/10.webp",
       "mini": "assets/images/ano3/dia-a-dia/10-mini.webp",
       "w": 720,
       "h": 1280
      },
      {
       "src": "assets/images/ano3/dia-a-dia/11.webp",
       "mini": "assets/images/ano3/dia-a-dia/11-mini.webp",
       "w": 720,
       "h": 1280
      },
      {
       "src": "assets/images/ano3/dia-a-dia/12.webp",
       "mini": "assets/images/ano3/dia-a-dia/12-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano3/dia-a-dia/13.webp",
       "mini": "assets/images/ano3/dia-a-dia/13-mini.webp",
       "w": 960,
       "h": 1280
      },
      {
       "src": "assets/images/ano3/dia-a-dia/14.webp",
       "mini": "assets/images/ano3/dia-a-dia/14-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano3/dia-a-dia/15.webp",
       "mini": "assets/images/ano3/dia-a-dia/15-mini.webp",
       "w": 959,
       "h": 1280
      },
      {
       "src": "assets/images/ano3/dia-a-dia/16.webp",
       "mini": "assets/images/ano3/dia-a-dia/16-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano3/dia-a-dia/17.webp",
       "mini": "assets/images/ano3/dia-a-dia/17-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano3/dia-a-dia/18.webp",
       "mini": "assets/images/ano3/dia-a-dia/18-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano3/dia-a-dia/19.webp",
       "mini": "assets/images/ano3/dia-a-dia/19-mini.webp",
       "w": 1280,
       "h": 960
      },
      {
       "src": "assets/images/ano3/dia-a-dia/20.webp",
       "mini": "assets/images/ano3/dia-a-dia/20-mini.webp",
       "w": 1204,
       "h": 1600
      }
     ]
    },
    {
     "id": "sarau",
     "titulo": "Sarau",
     "descricao": "",
     "fotos": [
      {
       "src": "assets/images/ano3/sarau/01.webp",
       "mini": "assets/images/ano3/sarau/01-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano3/sarau/02.webp",
       "mini": "assets/images/ano3/sarau/02-mini.webp",
       "w": 959,
       "h": 1280
      },
      {
       "src": "assets/images/home/01.webp",
       "mini": "assets/images/home/01-mini.webp",
       "w": 2000,
       "h": 1500
      },
      {
       "src": "assets/images/ano3/sarau/04.webp",
       "mini": "assets/images/ano3/sarau/04-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/ano3/sarau/05.webp",
       "mini": "assets/images/ano3/sarau/05-mini.webp",
       "w": 1600,
       "h": 900
      },
      {
       "src": "assets/images/ano3/sarau/06.webp",
       "mini": "assets/images/ano3/sarau/06-mini.webp",
       "w": 1600,
       "h": 900
      },
      {
       "src": "assets/images/ano3/sarau/07.webp",
       "mini": "assets/images/ano3/sarau/07-mini.webp",
       "w": 900,
       "h": 1600
      },
      {
       "src": "assets/images/ano3/sarau/08.webp",
       "mini": "assets/images/ano3/sarau/08-mini.webp",
       "w": 900,
       "h": 1600
      },
      {
       "src": "assets/images/ano3/sarau/09.webp",
       "mini": "assets/images/ano3/sarau/09-mini.webp",
       "w": 1600,
       "h": 1200
      },
      {
       "src": "assets/images/ano3/sarau/10.webp",
       "mini": "assets/images/ano3/sarau/10-mini.webp",
       "w": 1600,
       "h": 900
      },
      {
       "src": "assets/images/ano3/sarau/11.webp",
       "mini": "assets/images/ano3/sarau/11-mini.webp",
       "w": 1600,
       "h": 1200
      }
     ]
    },
    {
     "id": "visita-tecnica",
     "titulo": "Visita Técnica",
     "descricao": "",
     "fotos": [
      {
       "src": "assets/images/ano3/visita-tecnica/01.webp",
       "mini": "assets/images/ano3/visita-tecnica/01-mini.webp",
       "w": 1200,
       "h": 1600
      },
      {
       "src": "assets/images/home/02.webp",
       "mini": "assets/images/home/02-mini.webp",
       "w": 1600,
       "h": 1200
      },
      {
       "src": "assets/images/ano3/visita-tecnica/03.webp",
       "mini": "assets/images/ano3/visita-tecnica/03-mini.webp",
       "w": 1600,
       "h": 900
      }
     ]
    }
   ]
  },
  {
   "id": "final",
   "tipo": "final",
   "menu": "Final",
   "titulo": "Até aqui",
   "texto": "“Toda jornada chega ao fim, mas algumas histórias continuam existindo em cada lembrança.”",
   "fotos": [
    {
     "src": "assets/images/final/01.webp",
     "mini": "assets/images/final/01-mini.webp",
     "w": 720,
     "h": 1280
    }
   ],
   "fotoFormatura": null
  }
 ]
};
