(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`2e3ad8f4533a4a5a93d73731260907`;async function t(t){try{if(await new Promise(e=>setTimeout(e,500)),!t||t.trim()===``)throw Error(`Please enter a city name`);if(/^\d+$/.test(t.trim()))throw Error(`Please enter a valid city name`);let n=await fetch(`https://api.weatherapi.com/v1/current.json?key=${e}&q=${encodeURIComponent(t.trim())}`);if(!n.ok)throw Error(`City not found`);return await n.json()}catch(e){throw e}}var n=document.querySelector(`.weatherContainer`);function r(){n.innerHTML=``;let e=document.createElement(`div`);e.className=`flex justify-center items-center p-8`,e.innerHTML=`
    <div
      class="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"
    ></div>
  `,n.appendChild(e)}function i(e){n.innerHTML=``;let t=document.createElement(`div`);t.className=`bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-6`,t.innerHTML=`
  <div class="text-center">
    <h2 class="text-3xl font-bold">
      ${e.location.name}
    </h2>

    <p class="text-slate-500">
      ${e.location.country}
    </p>
  </div>

  <div class="flex flex-col items-center">
    <img
      src="https:${e.current.condition.icon}"
      alt="${e.current.condition.text}"
      class="w-24"
    />

    <p class="text-6xl font-bold">
      ${e.current.temp_c}°
    </p>

    <p class="text-xl text-slate-600">
      ${e.current.condition.text}
    </p>
  </div>

  <div class="grid grid-cols-2 gap-4">
    <div class="bg-slate-100 rounded-xl p-4">
      <p class="text-sm text-slate-500">Feels Like</p>
      <p class="font-bold">
        ${e.current.feelslike_c}°C
      </p>
    </div>

    <div class="bg-slate-100 rounded-xl p-4">
      <p class="text-sm text-slate-500">Humidity</p>
      <p class="font-bold">
        ${e.current.humidity}%
      </p>
    </div>

    <div class="bg-slate-100 rounded-xl p-4">
      <p class="text-sm text-slate-500">Wind</p>
      <p class="font-bold">
        ${e.current.wind_kph} km/h
      </p>
    </div>

    <div class="bg-slate-100 rounded-xl p-4">
      <p class="text-sm text-slate-500">Local Time</p>
      <p class="font-bold">
        ${e.location.localtime.split(` `)[1]}
      </p>
    </div>
  </div>
`,n.appendChild(t)}function a(e){n.innerHTML=``;let t=document.createElement(`div`);t.className=`bg-red-100 border border-red-400 text-red-700 p-4 rounded-lg`,t.textContent=e,n.appendChild(t)}var o=document.querySelector(`.searchForm`),s=document.querySelector(`.searchInput`);async function c(e){try{r(),await new Promise(requestAnimationFrame),i(await t(e))}catch(e){a(e.message)}}async function l(){await c(`Faridabad`)}l(),o.addEventListener(`submit`,async e=>{e.preventDefault();let t=s.value.trim();t&&(await c(t),s.focus())});