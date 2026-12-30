// StarkLLM 2.10 (es): news pill, manual section, help note, three new help problems and feature points, written from
// the merged changes since 2.9.2 and the app's own help (frontend/help/en). The changelog entry (title, notes) comes
// with the release notes. Nothing of it shows before the GitHub release is 2.10.0 or newer (src/i18n/release281.ts).
export default {
  "tag": "Novedades de la 2.10",
  "pill": "Hable con StarkLLM, traduzca cartas, rellene formularios",
  "manual": {
    "nav": "Novedades de la 2.10",
    "h2": "Novedades de la 2.10",
    "intro": "Con StarkLLM 2.10 puede hablar con StarkLLM y escuchar la respuesta, leer una carta al lado de su traducción a su idioma, recibir ayuda con un formulario PDF y escanear una carta directamente a la bandeja de entrada. Todo lo nuevo de la 2.9 (más abajo) sigue incluido.",
    "list": "- **Hablar.** Mantenga pulsado un botón, hable y escuche la respuesta. Su voz se pasa a texto en su ordenador y no se guarda. StarkLLM siempre dice que su voz es una voz de IA.\n- **Traducir una carta.** En la vista previa, **Traducir** muestra la carta y una traducción en palabras sencillas una al lado de la otra, párrafo por párrafo. Solo traduce un modelo que está en su ordenador. Vale el original.\n- **Formularios PDF.** StarkLLM enumera las casillas de un formulario y explica cada una con **¿Qué pongo aquí?**. **Rellenar** propone solo lo que sabe por su memoria y dice de dónde viene. Después guarde o imprima el formulario.\n- **Escanear una carta.** En la **Bandeja de entrada**, un escáner de su red doméstica escanea directamente a StarkLLM. Todas las páginas forman un solo PDF.\n- **Chat temporal.** Un chat que no se guarda ni se recuerda. Desaparece cuando lo cierra.\n- **Volver atrás en un chat.** **Volver hasta aquí** quita los mensajes posteriores, y **Chat nuevo desde aquí** empieza un chat nuevo en ese punto. Los mensajes quitados van a la papelera.\n- **Bloquear StarkLLM con Windows Hello.** Desactivado de forma predeterminada. Mientras StarkLLM está bloqueado, sus chats permanecen ocultos y su teléfono no puede usarlo.\n- **Plazos como calendario.** Los plazos se pueden ver como lista o como calendario, en persa con el calendario persa.\n- **Una pregunta antes de enviar secretos.** Cuando un mensaje parece una contraseña, un PIN, un código, un número de tarjeta o un IBAN, StarkLLM pregunta antes de enviarlo."
  },
  "help": "Novedades de la 2.10: Hablar, traducir una carta, formularios PDF, el botón de escanear en la bandeja de entrada, el chat temporal y el bloqueo con Windows Hello. El centro de ayuda de la aplicación (F1) explica cada una de estas funciones.",
  "problems": {
    "h": "Novedades de la 2.10",
    "items": [
      {
        "q": "29. Hablar no me oye, o no oigo ninguna respuesta",
        "cause": "Hablar necesita el micrófono, un modelo de voz en su ordenador y una voz para el idioma de la respuesta. Sin una voz para ese idioma, la respuesta solo se escribe.",
        "fix": [
          "Permita el micrófono para StarkLLM en la configuración de Windows (Privacidad > Micrófono) o, en un Mac, en los Ajustes del Sistema (Privacidad y seguridad > Micrófono).",
          "Mantenga pulsado el botón todo el tiempo que hable, o active «Tocar para empezar y terminar». Una pulsación demasiado corta se ignora.",
          "Compruebe que «Leer las respuestas en voz alta» está activado. Añada una voz en Ajustes > Apariencia e idioma > Idiomas.",
          "Si la voz se interrumpe a sí misma, use auriculares o desactive «Interrumpir hablando»."
        ]
      },
      {
        "q": "30. «No se encontró ningún escáner»",
        "cause": "El escáner y el ordenador deben estar en la misma red doméstica, y el interruptor de privacidad debe estar en «Conectado». Algunos escáneres no responden a la búsqueda.",
        "fix": [
          "Encienda el escáner y actívelo. Compruebe que no está en una red de invitados.",
          "Ponga el interruptor de privacidad de arriba en «Conectado».",
          "Escriba la dirección del escáner (por ejemplo 192.168.1.40) y elija «Añadir escáner». La dirección está en la pantalla del escáner o en la lista de dispositivos de su router.",
          "Si su escáner no puede escanear por la red, haga que guarde en una carpeta y añada esa carpeta en Ajustes > Documentos y cartas > Cartas desde una carpeta."
        ]
      },
      {
        "q": "31. «Para traducir hace falta un modelo que funcione en este ordenador»",
        "cause": "StarkLLM traduce una carta solo con un modelo de IA en su ordenador, nunca con un modelo en la nube.",
        "fix": [
          "Elija en el Centro de modelos un modelo que funcione en este ordenador y vuelva a pulsar «Traducir».",
          "Una carta muy larga se traduce por partes. «Detener» la interrumpe; lo ya traducido se queda."
        ]
      }
    ]
  },
  "features": {
    "documents": [
      {
        "k": "Traducir una carta",
        "v": "Pulse «Traducir» en la vista previa: la carta y una traducción en palabras sencillas aparecen una al lado de la otra, párrafo por párrafo. Los importes, las fechas y los IBAN se comparan con el original. Solo traduce un modelo que está en su ordenador, y vale el original."
      },
      {
        "k": "Formularios PDF",
        "v": "StarkLLM enumera las casillas de un formulario PDF y explica cada una en palabras sencillas con «¿Qué pongo aquí?». «Rellenar» propone solo lo que sabe por su memoria y dice de dónde viene. Los números fiscales, de identidad y de banco los escribe usted. Después guarde o imprima el formulario."
      },
      {
        "k": "Volver atrás en un chat",
        "v": "«Volver hasta aquí» quita de un chat los mensajes posteriores, y «Chat nuevo desde aquí» empieza un chat nuevo en ese punto. Los mensajes quitados van a la papelera y se pueden recuperar."
      }
    ],
    "privacy-switch": [
      {
        "k": "Chat temporal",
        "v": "Para una pregunta de la que no debe quedar nada: un chat temporal no se guarda, no se recuerda y no aparece en la búsqueda. Desaparece cuando lo cierra."
      },
      {
        "k": "Bloqueo con Windows Hello",
        "v": "Desactivado de forma predeterminada. StarkLLM pide Windows Hello al iniciarse y después de una ausencia. Hasta entonces, sus chats permanecen ocultos y su teléfono no puede usar StarkLLM. El bloqueo oculta StarkLLM; no cifra nada."
      }
    ],
    "inbox": [
      {
        "k": "Plazos como calendario",
        "v": "Vea los plazos como lista o como calendario. En persa, el calendario usa los meses persas."
      },
      {
        "k": "Una tarjeta por cada plazo",
        "v": "La página de inicio muestra una tarjeta por cada plazo que se acerca, con un botón «Listo»."
      }
    ],
    "safety": [
      {
        "k": "Una pregunta antes de enviar secretos",
        "v": "Cuando un mensaje parece una contraseña, un PIN, un código, un número de tarjeta o un IBAN, StarkLLM pregunta antes de enviarlo."
      }
    ],
    "scans": [
      {
        "k": "Escanear una carta",
        "v": "En la Bandeja de entrada, un escáner de su red doméstica escanea directamente a StarkLLM, sin instalar ningún controlador. Todas las páginas forman un solo PDF. El interruptor de privacidad debe estar en «Conectado», y las páginas van solo del escáner a su ordenador."
      }
    ],
    "voice": [
      {
        "k": "Hablar",
        "v": "Mantenga pulsado un botón, hable y escuche la respuesta. Su voz se pasa a texto en su ordenador y no se guarda. Puede detener la voz con Esc o hablando. StarkLLM siempre dice que su voz es una voz de IA, no de una persona."
      }
    ]
  }
};
