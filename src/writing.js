import './assets/style.css'
import { header, footer } from './nav.js'
import weddingFlowers from "./assets/writing/greenwedding_flowers.pdf";
import weddingFood from "./assets/writing/greenwedding_food.pdf";
import weddingPlace from "./assets/writing/greenwedding_place.pdf";
import weddingRings from "./assets/writing/greenwedding_rings.pdf";
import petpourriTalking from "./assets/writing/petpourri_talking.pdf";
import petpourriVolunteer from "./assets/writing/petpourri_volunteer.pdf";
import petpourriGuardians from "./assets/writing/petpourri_guardians.pdf";
import matureAgingPet from "./assets/writing/mature_agingpet.pdf";
import technicalIntegration from "./assets/writing/technical_integration.pdf";

document.querySelector('#app').innerHTML = `
  <div class="flex flex-col container">
    ${header}

    <main class="flex flex-col md:flex-row gap-4">
      <div class="flex-[2_1_60%] p-4">
        <div class="flex flex-col gap-2">
          <div class="flex-1 p-2 text-left font-bold">
            Technical code documentation 
            <ul class="font-semibold">
              <li class="rounded-2xl"><a href=${technicalIntegration} target="_blank" rel="noopener noreferrer">Explainer document about API integration</a></li>
            </ul>
          </div>
          <div class="flex-1 p-2 text-left font-bold">
            Help desk article for Build by Zendesk Apps
            <ul class="font-semibold">
              <li class="rounded-2xl"><a href="https://support.zendesk.com/hc/en-us/articles/4408830673306-Installing-and-using-the-Advanced-Search-app" target="_blank" rel="noopener noreferrer">Advanced Search</a></li>
            </ul>
          </div>
          <div class="flex-1 p-2 text-left font-bold">
            Articles for <span class="italic">Petpourri</span>, Dane County Humane Society newsmagazine
            <ul class="font-semibold">
              <li class="rounded-2xl"><a href=${petpourriTalking} target="_blank" rel="noopener noreferrer">Talking with Animals: Review of a Recent Lecture</a></li>
              <li class="rounded-2xl"><a href=${petpourriVolunteer} target="_blank" rel="noopener noreferrer">Rain, Snow or Shine: Volunteer Profile</a></li>
              <li class="rounded-2xl"><a href=${petpourriGuardians} target="_blank" rel="noopener noreferrer">Princess and Lorraine: Guardians for Life</a></li>
            </ul>
          </div>
          <div class="flex-1 p-2 text-left font-bold">
            Article for <span class="italic">Mature Lifestyles</span> magazine on aging pets
            <ul class="font-semibold">
              <li class="rounded-2xl"><a href=${matureAgingPet} target="_blank" rel="noopener noreferrer">Caring for Your Aging Pet</a></li>
            </ul>
          </div>
          <div class="flex-1 p-2 text-left font-bold">
            Essays for unpublished book on green weddings
            <ul class="font-semibold">
              <li class="rounded-2xl"><a href=${weddingFlowers} target="_blank" rel="noopener noreferrer">The Flowers</a></li>
              <li class="rounded-2xl"><a href=${weddingFood} target="_blank" rel="noopener noreferrer">The Food</a></li>
              <li class="rounded-2xl"><a href=${weddingPlace} target="_blank" rel="noopener noreferrer">The Place</a></li>
              <li class="rounded-2xl"><a href=${weddingRings} target="_blank" rel="noopener noreferrer">The Rings</a></li>
            </ul>
          </div>
        </div>
      </div>
    </main>

    ${footer}
  </div>

`
