---
layout: page
permalink: /people/
title: people
description: Treangen lab members
nav: true
nav_order: 1
display_categories: [PI, Current members, Lab alumni]
horizontal: false
---

<!-- pages/profiles.md -->
<script>
  // Decide the view before the page is drawn, so the card grid does not flash before the hexagons appear.
  document.documentElement.classList.add("people-hex-first");
</script>
<div class="people-view-toggle" id="people-toggle" role="group" aria-label="Choose how lab members are shown" hidden>
  <button type="button" data-view="hex" class="is-active">Hexagon view</button>
  <button type="button" data-view="grid">Grid view</button>
</div>
{% comment %}
  Year slider: people who had not yet joined by the chosen year fade to grey.
  A person's year is `since` in their profile (alumni, PI) or the year part of `joined` (current members, undergraduates).
{% endcomment %}
{% assign this_year = site.time | date: '%Y' %}
<div class="people-year" id="people-year" hidden>
  <label for="people-year-range">The lab through <output id="people-year-out" for="people-year-range">{{ this_year }}</output></label>
  <div class="people-year-track">
    <span aria-hidden="true">2018</span>
    <input type="range" id="people-year-range" min="2018" max="{{ this_year }}" step="1" value="{{ this_year }}" list="people-year-ticks">
    <span aria-hidden="true">{{ this_year }}</span>
  </div>
  <datalist id="people-year-ticks">{% for y in (2018..this_year) %}<option value="{{ y }}"></option>{% endfor %}</datalist>
  <p class="people-year-note" id="people-year-note" aria-live="polite"></p>
</div>
<script type="application/json" id="people-since">
{ {% for person in site.profiles %}{% assign yr = person.since | default: person.joined | floor %}{% if yr > 0 %}{{ person.title | jsonify }}: {{ yr }}, {% endif %}{% endfor %}{% for person in site.data.undergrads %}{% if person.joined %}{{ person.name | jsonify }}: {{ person.joined | floor }}, {% endif %}{% endfor %}"": 0 }
</script>
<div id="people-bubbles" class="people-bubbles" hidden>
  <div class="people-bubbles-stage" data-open-below="nkokroko,ehuang" data-open-left="nsapoval" data-open-right="yliu">
    {% for category in page.display_categories %}
      {% assign members = site.profiles | where: "category", category | sort: "importance" %}
      {% if category == "Lab alumni" %}
        {% assign members = site.profiles | where: "category", category | sort: "departed" | reverse %}
      {% endif %}
      {% for person in members %}
        {% assign ext = person.img | split: "." | last | prepend: "." %}
        {% assign img_base = person.img | remove: ext %}
        <button
          type="button"
          class="people-bubble"
          data-category="{{ category | slugify }}"
          data-name="{{ person.title | escape }}"
          data-description="{{ person.description | escape }}"
          data-topics="{{ person.topics | join: '|' | escape }}"
          data-url="{{ person.url | relative_url }}"
          data-slug="{{ person.url | split: '/' | last }}"
          {% assign yr = person.since | default: person.joined | floor %}{% if yr > 0 %}data-since="{{ yr }}"{% endif %}
          {% if person.hex_swap %}data-swap="{{ person.hex_swap }}"{% endif %}
          {% if person.hex_above %}data-above="{{ person.hex_above }}"{% endif %}
          data-focus="{{ person.img_focus | default: '50,35,1.8' }}"
          {% if person.phd_alum %}data-phd="true"{% endif %}
          aria-label="{{ person.title | escape }}"
        >
          <span class="people-bubble-photo">
            <span class="people-bubble-inner">
              {% if person.img %}
                <img
                  src="{{ img_base | relative_url }}-480.webp"
                  onerror="this.onerror=null; this.src='{{ person.img | relative_url }}';"
                  alt=""
                  loading="eager"
                >
              {% else %}
                <span class="people-bubble-initials">{{ person.initials }}</span>
              {% endif %}
            </span>
          </span>
          <span class="people-bubble-name">{{ person.title }}</span>
        </button>
      {% endfor %}
      {% comment %} Undergraduate researchers: current ones sit next to the current members, former ones after the alumni. {% endcomment %}
      {% if category == "Current members" %}
        {% assign ugs = site.data.undergrads | where: "status", "current" %}
        {% for person in ugs %}{% include undergrad_bubble.liquid %}{% endfor %}
      {% elsif category == "Lab alumni" %}
        {% assign ugs = site.data.undergrads | where: "status", "alum" %}
        {% for person in ugs %}{% include undergrad_bubble.liquid %}{% endfor %}
      {% endif %}
    {% endfor %}
    <button
      type="button"
      class="people-bubble people-bubble-open"
      data-category="open"
      data-since="{{ this_year }}"
      data-name="Open position: PhD student"
      data-description="The Treangen Lab is hiring a PhD student. This could be you."
      data-topics=""
      data-url="{{ '/news/hiring_2026/' | relative_url }}"
      data-link-text="About the open positions"
      aria-label="Open position: PhD student"
    >
      <span class="people-bubble-photo">
        <span class="people-bubble-inner">
          <span class="people-bubble-initials">PhD<br>student</span>
        </span>
      </span>
      <span class="people-bubble-name">Open position</span>
    </button>
    <button
      type="button"
      class="people-bubble people-bubble-open"
      data-category="open"
      data-since="{{ this_year }}"
      data-name="Open position: Postdoctoral Scientist"
      data-description="The Treangen Lab is hiring a Postdoctoral Scientist. This could be you."
      data-topics=""
      data-url="{{ '/news/hiring_2026/' | relative_url }}"
      data-link-text="About the open positions"
      aria-label="Open position: Postdoctoral Scientist"
    >
      <span class="people-bubble-photo">
        <span class="people-bubble-inner">
          <span class="people-bubble-initials">Postdoctoral<br>Scientist</span>
        </span>
      </span>
      <span class="people-bubble-name">Open position</span>
    </button>
    <button
      type="button"
      class="people-bubble people-bubble-open"
      data-category="open"
      data-since="{{ this_year }}"
      data-name="Open position: Research Engineer"
      data-description="The Treangen Lab is hiring a Research Engineer. This could be you."
      data-topics=""
      data-url="{{ '/news/hiring_2026/' | relative_url }}"
      data-link-text="About the open positions"
      aria-label="Open position: Research Engineer"
    >
      <span class="people-bubble-photo">
        <span class="people-bubble-inner">
          <span class="people-bubble-initials">Research<br>Engineer</span>
        </span>
      </span>
      <span class="people-bubble-name">Open position</span>
    </button>
  </div>
  <p class="people-bubbles-legend">
    <span class="key-item"><span class="key key-pi"></span>PI</span> <span class="key-item"><span class="key key-current-members"></span>Current members</span>
    <span class="key-item"><span class="key key-lab-alumni"></span>Lab alumni</span>
    {% if site.data.undergrads.size > 0 %}<span class="key-item"><span class="key key-undergrad"></span>Undergraduate researchers</span>{% endif %}
    <span class="key-item"><span class="key key-future"></span>Future members</span>
  </p>
  <div id="people-detail" class="people-detail" aria-live="polite">
    <p class="people-detail-hint">Hover over a photo for details; click to open the profile.</p>
  </div>
</div>

<div class="profiles" id="people-list">
{% if site.enable_project_categories and page.display_categories %}
  <!-- Display categorized profiles -->
  {% for category in page.display_categories %}
  <a id="{{ category }}" href=".#{{ category }}">
    <h2 class="category">{{ category }}</h2>
  </a>
  {% assign categorized_projects = site.profiles | where: "category", category %}
  {% assign sorted_projects = categorized_projects | sort: "importance" %}
  {% if category == "Lab alumni" %}
    {% assign sorted_projects = categorized_projects | sort: "departed" | reverse %}
  {% endif %}
  {% if category == "Current members" %}
    {% assign sorted_projects = categorized_projects | sort: "joined" | reverse %}
  {% endif %}
  <!-- Generate cards for each project -->
  {% if page.horizontal %}
  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
  {% endfor %}

  {% if site.data.undergrads.size > 0 %}
  <a id="undergraduate-researchers" href=".#undergraduate-researchers">
    <h2 class="category">Undergraduate researchers</h2>
  </a>
  <div class="row row-cols-1 row-cols-md-3">
    {% for person in site.data.undergrads %}
    <div class="col">
      {% if person.link %}<a href="{{ person.link }}" rel="noopener">{% endif %}
        <div class="card h-100 {% if person.link %}hoverable{% endif %} people-undergrad-card">
          {% if person.img %}
            {% include figure.liquid loading="lazy" path=person.img sizes="300px" alt="" class="card-img-top" %}
          {% endif %}
          <div class="card-body">
            <h2 class="card-title">{{ person.name }}</h2>
            <p class="card-text">{{ person.short | default: person.description }}</p>
            {% if person.topics %}
              <div class="topic-tags">
                {% for topic in person.topics %}<span class="topic-tag">{{ topic }}</span>{% endfor %}
              </div>
            {% endif %}
          </div>
        </div>
      {% if person.link %}</a>{% endif %}
    </div>
    {% endfor %}
  </div>
  {% endif %}

{% else %}

<!-- Display profiles without categories -->

{% assign sorted_projects = site.profiles | sort: "importance" %}

  <!-- Generate cards for each project -->

{% if page.horizontal %}

  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
{% endif %}
</div>

{% assign alumni = site.profiles | where: "category", "Lab alumni" %}
{% assign in_academia = alumni | where: "sector", "academia" | size %}
{% assign in_industry = alumni | where: "sector", "industry" | size %}
<h2 class="people-sectors-title">Where lab alumni are now</h2>
<div id="alumni-sectors" class="alumni-sectors" data-academia="{{ in_academia }}" data-industry="{{ in_industry }}">
  <svg class="alumni-sectors-pie" viewBox="0 0 120 120" role="img" aria-label="Lab alumni in academia and industry"></svg>
  <div class="alumni-sectors-body">
    <p class="alumni-sectors-summary">
      Of {{ in_academia | plus: in_industry }} lab alumni with a known current position, {{ in_academia }} are in academia and
      {{ in_industry }} are in industry.
    </p>
    <ul class="alumni-sectors-legend">
      <li><span class="swatch swatch-academia"></span>Academia <span class="count">{{ in_academia }}</span></li>
      <li><span class="swatch swatch-industry"></span>Industry <span class="count">{{ in_industry }}</span></li>
    </ul>
    <p class="alumni-sectors-note">Academia includes faculty, postdoctoral and graduate positions at universities and research hospitals.</p>
  </div>
</div>

<script defer src="{{ '/assets/js/people-bubbles.js' | relative_url | bust_file_cache }}"></script>
