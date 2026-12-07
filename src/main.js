import './assets/style.css'
import { header, footer } from './nav.js'

document.querySelector('#app').innerHTML = `
  <div class="flex flex-col container">
    ${header}

    <main class="flex flex-col md:flex-row gap-4">
      <div class="flex-[2_1_60%] p-4">
        <div class="flex flex-col gap-2 text-left">
          <p class="pb-4">I have been a web developer or software engineer for over 15 years. As artificial intelligence takes an outsized role in the authorship and 
          creativity of code, I look to return to my core strength of writing. At every job, I am the one that explains technical concepts to the 
          non-technical in an understandable, accessible way. The unheralded piece of software engineering, I author the documentation for support staff, 
          the public, and other audiences.</p>
          Human writing possesses an essential quality that artificial intelligence can never replicate. It is that humanity that makes writing valuable,
          an essential part of aiding the user, guiding the customer, and perfecting the company reputation. Who hasn't received an obviously AI-generated form letter and
          thought less of the company sending it. In whatever form, technical documentation, marketing copy, or informative essay, 
          human-authored work sets your company above the others as more focused on customer service with a bespoke understanding of the client.</p>
          <p>In addition to the items available in my <a href="/writing.html">portfolio</a>, I have also written ASTM standards for building supply products and
          end-user documentation for Zendesk-branded plugins. I served as the editor of the Dane County Humane Society's newsmagazine for three years,
          increasing its popularity to a level that the <span class="italic">Wisconsin State Journal</span> started publishing it as an insert in their Sunday edition. I also served as
          the editor of the <span class="italic">Gumee</span> tourism magazine for the Apostle Islands National Lakeshore, and edited the first edition of
          <a href="https://www.amazon.com/The-Wisconsin-Beer-Guide-Companion/dp/0978851609" class="underline underline-offset-2">The Wisconsin Beer Guide: A Travel Companion</a>.</p>
        </div>
      </div>
      <div class="flex-5 p-4 font-semibold text-left">
        <span class="italic text-lg pb-4 block">Writing is a really important part of human cognition. ...Outsourcing thinking and writing to AI risks very serious
        deterioration in cognitive capacity."</span>  -- <a href="https://danielleclode.com.au/" class="underline underline-offset-2">Danielle Clode</a>, science writer of over a dozen books
      </div>
    </main>

    ${footer}
  </div>

`

