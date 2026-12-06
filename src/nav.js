import './assets/style.css'
import resume from './assets/resume.pdf'

export const header = `
  <header class="flex-col md:flex-row">
      <h1 class="flex-1 p-4">Tiffany Green</h1>
      <nav class="flex-1 p-4 font-medium">
        <a href="/">Home</a> | 
        <a href=${resume} target="_blank" rel="noopener noreferrer">Resume</a> | 
        <!-- <a href="/web.html">Web</a> |  //-->
        <a href="/writing.html">Writing</a>
      </nav>
  </header>
`

export const footer =`
  <footer>
    <div>&copy; 2026 | <a href="https://www.linkedin.com/in/tiffanydgreen/">LinkedIn</a></div>
    <div class="text-sm disclaimer">All rights are reserved, including a strict reservation of rights against text and data mining, web scraping,
    and any training, fine-tuning, or prompting of artificial intelligence (AI) or large language models (LLMs). 
    Unauthorized reproduction or input into AI systems is prohibited.</div><br />
    <div class="italic text-xs">Background modified from <a href="https://www.magnific.com/free-vector/vector-damask-seamless-pattern-element-classical-luxury-old-fashioned-damask-ornament-royal-victorian-style_9574146.htm#fromView=keyword&page=1&position=3&uuid=753fcfe2-a2dd-430e-ad8c-bbef43705747&track=ais_hybrid&query=1960s+vintage+wallpaper+green+damask">image by GarryKillian on Magnific</a></div>
  </footer>
`