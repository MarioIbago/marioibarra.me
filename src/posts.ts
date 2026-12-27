import type { Translate } from './content'

export type Post = {
  slug: string
  title: string
  category: 'Coding' | 'Tech' | 'EdTech'
  art: string
  intro: string
  paragraphs: string[]
  snippet?: string
  tech: string
  video?: string
}

export function posts(t: Translate): Post[] {
  return [
    {
      slug: 'error-algebra',
      title: t('¿De dónde salió ese 7?', 'Where did that 7 come from?'),
      category: 'EdTech',
      art: 'reader',
      tech: 'Cuantly',
      intro: t(
        'En Cuantly, una respuesta equivocada me ayuda a elegir el siguiente ejercicio.',
        'In Cuantly, a wrong answer helps me choose the next problem.',
      ),
      paragraphs: [
        t(
          'Imagina que le pido a alguien resolver 2x + 3 = 11 y me dice que x vale 7. Como tutor, lo primero que quiero ver es el renglón anterior.',
          'Suppose I ask someone to solve 2x + 3 = 11 and they tell me x is 7. As a tutor, the first thing I want to see is the line right above that answer.',
        ),
        t(
          'Si escribió 2x = 14, ya sé de dónde salió el 7. Dividió bien entre dos. La duda está en qué hacer con el 3. Si solo tengo el resultado, esa explicación sigue siendo una hipótesis.',
          'If they wrote 2x = 14, I know where the 7 came from. They divided by two correctly. The tricky part was what to do with the 3. If I only have the final answer, that explanation is still a guess.',
        ),
        t(
          'Ahí haría una pausa. ¿Qué operación deja el lado izquierdo en 2x? Restar 3. Al hacerlo en ambos lados queda 2x = 8. Ahora sí, x vale 4. Lo comprobamos sustituyendo el 4 en la ecuación original.',
          'That’s where I’d pause. What operation leaves just 2x on the left? Subtracting 3. Doing it on both sides gives us 2x = 8, so x is 4. We can check by plugging 4 into the original equation.',
        ),
        t(
          'Esa es la idea que llevo a Cuantly. Para el siguiente intento elegiría 3x + 5 = 20 y pediría solo el primer paso. Si aparece 3x = 15, ya tengo una señal de que la explicación sirvió.',
          'That’s the idea I’m building into Cuantly. For the next attempt, I’d pick 3x + 5 = 20 and ask for just the first step. Seeing 3x = 15 would tell me the explanation might have clicked.',
        ),
      ],
    },
    {
      slug: 'buscar-apuntes',
      title: t('Un buscador para mis apuntes de Economía', 'A search tool for my economics notes'),
      category: 'Coding',
      art: 'key',
      tech: 'Python',
      intro: t(
        'Con unas líneas de Python puedo encontrar el párrafo que quiero pasarle a un modelo.',
        'A few lines of Python help me find the paragraph I want to give a model.',
      ),
      paragraphs: [
        t(
          'A veces recuerdo dos palabras de una clase y nada más. Si busco “precio demanda”, quiero recuperar el ejemplo completo, aunque esas palabras estén en extremos distintos del párrafo.',
          'Sometimes I can only remember two words from a lecture. If I search for “price demand”, I want the whole example, even if the words are at opposite ends of a paragraph.',
        ),
        t(
          'Para armar una primera versión, separo mis apuntes por párrafos. Convierto cada uno en un conjunto de palabras en minúsculas. Así, repetir “precio” cinco veces cuenta igual que escribirlo una vez.',
          'For a first pass, I split my notes into paragraphs and turn each one into a set of lowercase words. That way, repeating “price” five times counts the same as writing it once.',
        ),
        t(
          'En Python, el operador & me da las palabras que comparten dos conjuntos. Ordeno los párrafos por el número de coincidencias y conservo su posición original para poder volver a la fuente.',
          'In Python, the & operator gives me the words two sets have in common. I rank paragraphs by how many words match and keep their original positions so I can go back to the source.',
        ),
        t(
          'Prueba cambiar “precio” por “costo” en la consulta. El resultado pierde un punto aunque la idea esté relacionada. Esa es una buena prueba para decidir cuándo vale la pena buscar también por significado.',
          'Try replacing “price” with “cost” in the query. The match loses a point even though the ideas are related. That’s a useful test for deciding when a search by meaning is worth adding.',
        ),
      ],
      snippet: t(
        String.raw`import re

notas = [
    "Una curva de demanda relaciona precio y cantidad.",
    "La inflación mide un cambio en el nivel de precios.",
]
def palabras(texto):
    return set(re.findall(r"\w+", texto.lower()))

consulta = palabras("precio demanda")
filas = enumerate(notas, start=1)
puntaje = lambda fila: len(consulta & palabras(fila[1]))
for fila in sorted(filas, key=puntaje, reverse=True):
    if puntaje(fila):
        print(*fila)`,
        String.raw`import re

notes = [
    "A demand curve relates price and quantity.",
    "Inflation measures a change in the level of prices.",
]
def words(text):
    return set(re.findall(r"\w+", text.lower()))

query = words("price demand")
rows = enumerate(notes, start=1)
score = lambda row: len(query & words(row[1]))
for row in sorted(rows, key=score, reverse=True):
    if score(row):
        print(*row)`,
      ),
    },
    {
      slug: 'contexto-agentes',
      title: t('¿Qué necesita saber cada agente?', 'What does each agent need to know?'),
      category: 'Tech',
      art: 'server',
      tech: 'Home Lab',
      intro: t(
        'Así reparto una tarea de programación entre agentes que trabajan en mi red local.',
        'Here’s how I split a coding task across agents on my local network.',
      ),
      paragraphs: [
        t(
          'En mi Home Lab construí un orquestador que coordina agentes y recupera contexto de mis archivos. Una de las decisiones más interesantes es qué parte del proyecto puede ayudarle a cada agente.',
          'I built an orchestrator in my home lab to coordinate agents and retrieve context from my files. One of the most interesting decisions is which parts of the project each agent needs.',
        ),
        t(
          'Pensemos en un botón que se sale de la pantalla en el celular. Al agente que va a corregirlo le pasaría el componente, sus estilos y una captura con el ancho de pantalla donde falla.',
          'Take a button that spills off the screen on mobile. I’d give the agent fixing it the component, its styles and a screenshot with the viewport width where it breaks.',
        ),
        t(
          'Al que va a probar el cambio le daría la ruta, los pasos para reproducir el problema y una condición concreta. A 360 píxeles de ancho, el botón debe verse completo y responder al toque.',
          'I’d give the agent testing the change the page URL, steps to reproduce the problem and one concrete condition. At a width of 360 pixels, the entire button should be visible and respond to a tap.',
        ),
        t(
          'Para juntar ambos trabajos, me sirve que el primero anote qué cambió y el segundo registre qué pudo comprobar. Si falta una prueba, sé exactamente dónde retomar la tarea.',
          'To bring both pieces together, I want the first agent to record what changed and the second to report what it could verify. If a test is missing, I know exactly where to pick up.',
        ),
      ],
    },
    {
      slug: 'subtitulos-markdown',
      title: t(
        'De subtítulos a Markdown con JavaScript',
        'From subtitles to Markdown with JavaScript',
      ),
      category: 'Coding',
      art: 'camera',
      tech: 'JavaScript',
      intro: t(
        'Conservo el segundo exacto de cada explicación para encontrarla después en el video.',
        'I keep the exact start time of each explanation so I can find it in the video later.',
      ),
      paragraphs: [
        t(
          'Cuando explico código en video, me gustaría que alguien pudiera buscar una frase en el blog y volver justo al momento en que aparece en pantalla. Los subtítulos ya tienen casi todo lo que necesito.',
          'When I explain code on video, I want readers to find a phrase on the blog and jump back to the moment it appears on screen. Subtitles already contain almost everything I need.',
        ),
        t(
          'Un bloque SRT típico contiene un número, un intervalo de tiempo y una o varias líneas de texto. Para la nota me quedo con la hora de inicio y junto las líneas de cada bloque en una sola frase.',
          'A typical SRT block contains a number, a time range and one or more lines of text. For my notes, I keep the start time and join the lines in each block into a single sentence.',
        ),
        t(
          'El ejemplo se puede probar en la consola del navegador. Añade un bloque separado por una línea en blanco y verás otra marca de tiempo en negritas al renderizar el Markdown.',
          'You can try the example in your browser console. Add another block after a blank line and you’ll see a second bold timestamp when you render the Markdown.',
        ),
        t(
          'Antes de publicar, revisaría los nombres de variables contra el código original. Un subtítulo puede convertir “useState” en dos palabras y cambiar por completo lo que alguien va a copiar.',
          'Before publishing, I’d check variable names against the original code. A caption can split “useState” into two words and completely change what someone copies.',
        ),
      ],
      snippet: t(
        String.raw`const srt = "1\n00:00:15,200 --> 00:00:17,900\nAbro\nla consola."
const notas = srt.trim().split(/\r?\n\s*\r?\n/).map(bloque => {
  const [, tiempo, ...texto] = bloque.split(/\r?\n/)
  const inicio = tiempo.split(",")[0]
  return "**" + inicio + "** " + texto.join(" ")
})
console.log(notas.join("\n\n"))`,
        String.raw`const srt = "1\n00:00:15,200 --> 00:00:17,900\nI open\nthe console."
const notes = srt.trim().split(/\r?\n\s*\r?\n/).map(block => {
  const [, time, ...text] = block.split(/\r?\n/)
  const start = time.split(",")[0]
  return "**" + start + "** " + text.join(" ")
})
console.log(notes.join("\n\n"))`,
      ),
    },
    {
      slug: 'fine-tuning-contexto',
      title: t('¿Cuándo vale la pena ajustar un modelo?', 'When is fine-tuning worth it?'),
      category: 'Tech',
      art: 'disk',
      tech: 'Fine-tuning · RAG',
      intro: t(
        'Una prueba con la misma pregunta me ayuda a separar dos problemas frecuentes en un tutor de IA.',
        'Testing the same question twice helps me separate two common problems in an AI tutor.',
      ),
      paragraphs: [
        t(
          'Después de ajustar un modelo en mi computadora me quedó una pregunta práctica. Cuando un tutor de IA responde mal, ¿qué información tenía al momento de contestar?',
          'After fine-tuning a model on my computer, I had a practical question. When an AI tutor gives a poor answer, what information did it have when it answered?',
        ),
        t(
          'Le pediría que explique el ejemplo de elasticidad que usamos en clase. Después repetiría la pregunta en una conversación nueva, esta vez con el párrafo de mis apuntes que contiene el ejemplo.',
          'I’d ask it to explain the elasticity example from class. Then I’d repeat the question in a fresh conversation, this time including the paragraph from my notes that describes the example.',
        ),
        t(
          'Si con el párrafo acierta, empezaría por mejorar la búsqueda. Con RAG puedo recuperar fragmentos relevantes antes de generar la respuesta y actualizar mis notas cada vez que cambia el material.',
          'If it gets the answer right with that paragraph, I’d start by improving search. Retrieval-augmented generation lets me fetch relevant passages before the model answers and update my notes as the material changes.',
        ),
        t(
          'Si tiene los datos correctos pero da la solución completa cuando le pido una pista, probaría instrucciones y ejemplos de buenas pistas. Si el patrón persiste, consideraría el fine-tuning y reservaría preguntas nuevas para medir si el ajuste ayudó.',
          'If it has the right facts but gives away the answer when I ask for a hint, I’d try clearer instructions and examples of good hints. If the pattern persists, I’d consider fine-tuning and set aside fresh questions to check whether it helped.',
        ),
      ],
    },
    {
      slug: 'tarjetas-de-repaso',
      title: t('Una pregunta por tarjeta', 'One question per flashcard'),
      category: 'EdTech',
      art: 'book',
      tech: 'Question Maxxing',
      intro: t(
        'Así convierto un párrafo sobre demanda en tres tarjetas que puedo evaluar por separado.',
        'Here’s how I turn one paragraph on demand into three flashcards I can grade separately.',
      ),
      paragraphs: [
        t(
          'Al diseñar las tarjetas de Question Maxxing, me hago una pregunta sencilla. Si fallo esta tarjeta, ¿voy a saber qué necesito repasar?',
          'When I design flashcards for Question Maxxing, I ask myself a simple question. If I miss this card, will I know what to review?',
        ),
        t(
          'Tomo una idea de Economía. Si baja el precio de un bien y todo lo demás se mantiene constante, la cantidad demandada suele aumentar. En una gráfica eso se representa con un movimiento sobre la misma curva de demanda.',
          'Take an idea from economics. When the price of a good falls and everything else stays constant, the quantity demanded usually rises. On a graph, that’s a movement along the same demand curve.',
        ),
        t(
          'La primera tarjeta pregunta qué suele pasar con la cantidad demandada si baja el precio. La segunda pregunta qué se mantiene constante. La tercera pide dibujar el movimiento en la gráfica.',
          'The first card asks what usually happens to quantity demanded when the price falls. The second asks what stays constant. The third asks me to draw the movement on a graph.',
        ),
        t(
          'Si acierto las dos primeras y desplazo la curva en la tercera, ya sé qué practicar. Para la siguiente sesión cambiaría el ejemplo por boletos de cine y volvería a dibujar la gráfica de memoria.',
          'If I get the first two right but shift the curve on the third, I know what to practice. Next time I’d use movie tickets as the example and draw the graph again from memory.',
        ),
      ],
    },
  ]
}
