import './assets/style.css'
import { header, footer } from './nav.js'

document.querySelector('#app').innerHTML = `
  <div class="flex flex-col container">
    ${header}

    <main class="flex flex-col md:flex-row gap-4">
      <div class="flex-[2_1_60%] p-4">
        <div class="flex flex-col gap-2">
          <div class="flex-1 p-2">
            Principal Engineer — Big Think, Washington DC (remote)
              Sep 2024 - present
              Lead technical development and architecture for the Big Think+ web application, a Ruby on Rails back end with Svelte.js front end. Hands-on engineering work (75%) while also providing technical leadership and strategic planning (25%) in collaboration with the product and engineering teams.
              Built enterprise API integrations using Ruby on Rails and SQL for Workday CCL, SAP Success Factors, and Percipio Skillsoft, achieving one of the first Certified Integrations in Workday's early adopters program.
              Built MCP server to provide Big Think content within Microsoft Copilot and Claude AI. 
              Built AI Practice & Apply leadership coaching chatbot.
          </div>
          <div class="flex-1 p-2">Nested Bottom</div>
        </div>
      </div>
      <div class="flex-1 p-4">Skills</div>
    </main>

    ${footer}
  </div>

`
