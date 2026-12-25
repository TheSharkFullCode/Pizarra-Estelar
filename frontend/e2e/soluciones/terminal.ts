// Comandos que resuelven cada misión de terminal, otras formas que también valen y formas que no.
export const COMANDOS: Record<string, string[]> = {
  "term-01": [
    "pwd"
  ],
  "term-02": [
    "cd Documentos"
  ],
  "term-03": [
    "cd Documentos",
    "cd .."
  ],
  "term-04": [
    "mkdir mi-web"
  ],
  "term-05": [
    "cd mi-web",
    "New-Item index.html"
  ],
  "term-06": [
    "cd mi-web",
    "mkdir css, js",
    "New-Item css/estilos.css, js/main.js"
  ],
  "term-07": [
    "echo \"Hola mundo\" > saludo.txt",
    "cat saludo.txt"
  ],
  "term-08": [
    "rm basura.txt"
  ],
  "term-09": [
    "mkdir tienda",
    "cd tienda",
    "mkdir css, js, img",
    "ni index.html",
    "ni css/estilos.css",
    "ni js/app.js"
  ],
  "vite-01": [
    "node -v"
  ],
  "vite-02": [
    "npm create vite@latest peluqueria-carlos -- --template react"
  ],
  "vite-03": [
    "cd peluqueria-carlos",
    "npm install"
  ],
  "vite-04": [
    "cd peluqueria-carlos",
    "npm run dev"
  ],
  "vite-05": [
    "cd peluqueria-carlos",
    "mkdir src/components",
    "New-Item src/components/Boton.jsx"
  ],
  "vite-06": [
    "npm create vite@latest fruteria-sol",
    "React",
    "JavaScript"
  ],
  "vite-07": [
    "npm create vite@latest taller-coches -- --template react",
    "cd taller-coches",
    "npm install",
    "mkdir src/components",
    "npm run dev"
  ],
  "term-10": [
    "cd tienda",
    "code ."
  ],
  "pelu-01": [
    "npm create vite@latest barberia-carlos -- --template react"
  ],
  "todo-01": [
    "npm create vite@latest mis-tareas -- --template react"
  ]
}

export const TAMBIEN_VALEN: [string, string, string[]][] = [
  [
    "term-05",
    "rutas con barra de Windows",
    [
      "New-Item mi-web\\index.html"
    ]
  ],
  [
    "term-04",
    "New-Item Directory",
    [
      "New-Item -ItemType Directory -Name mi-web"
    ]
  ],
  [
    "term-04",
    "ruta larga",
    [
      "New-Item -Path . -Name \"mi-web\" -ItemType \"Directory\""
    ]
  ],
  [
    "term-08",
    "del",
    [
      "del basura.txt"
    ]
  ],
  [
    "term-08",
    "Remove-Item",
    [
      "Remove-Item basura.txt"
    ]
  ],
  [
    "term-07",
    "type",
    [
      "echo \"Hola mundo\" > saludo.txt",
      "type saludo.txt"
    ]
  ],
  [
    "term-02",
    "minúsculas",
    [
      "cd documentos"
    ]
  ],
  [
    "term-01",
    "Get-Location",
    [
      "Get-Location"
    ]
  ],
  [
    "vite-02",
    "sin @latest",
    [
      "npm create vite peluqueria-carlos -- --template react"
    ]
  ],
  [
    "vite-07",
    "en una línea y con npm i",
    [
      "npm create vite@latest taller-paco -- --template react; cd taller-paco; npm i; mkdir src/components; npm run dev"
    ]
  ],
  ["term-10", "en una línea", ["cd tienda; code ."]],
  ["term-03", "entre comillas y en una línea", ["cd \"Documentos\"; cd .."]]
]

export const NO_VALEN: [string, string, string[]][] = [
  [
    "term-01",
    "echo de la ruta",
    [
      "echo C:\\Users\\Oscar"
    ]
  ],
  [
    "vite-06",
    "con --template",
    [
      "npm create vite@latest fruteria-sol -- --template react"
    ]
  ],
  [
    "term-06",
    "sin comas, como en Linux",
    [
      "cd mi-web",
      "mkdir css js",
      "touch css/estilos.css js/main.js"
    ]
  ],
  [
    "term-08",
    "borra de más",
    [
      "rm basura.txt, importante.txt"
    ]
  ],
  ["term-10", "abre la carpeta equivocada", ["code .", "cd tienda"]]
]
