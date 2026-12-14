---
layout: default
permalink: /blog/
title: blog
nav: true
giscus_comments: true
nav_order: 6
pagination:
  enabled: true
  collection: posts
  permalink: /page/:num/
  per_page: 5
  sort_field: date
  sort_reverse: true
  trail:
    before: 1 # The number of links before the current page
    after: 3 # The number of links after the current page
---

<div class="post">

{% assign blog_name_size = site.blog_name | size %}
{% assign blog_description_size = site.blog_description | size %}

{% if blog_name_size > 0 or blog_description_size > 0 %}

  <div class="header-bar">
    <h1>{{ site.blog_name }}</h1>
    <h2>{{ site.blog_description }}</h2>
  </div>
  {% endif %}

{% if site.display_tags or site.display_categories %}

  <div class="tag-category-list">
    <ul class="p-0 m-0">
      {% for tag in site.display_tags %}
        <li>
          <i class="fa-solid fa-hashtag fa-sm"></i> <a href="{{ tag | slugify | prepend: '/blog/tag/' | relative_url }}">{{ tag }}</a>
        </li>
        {% unless forloop.last %}
          <li aria-hidden="true">&bull;</li>
        {% endunless %}
      {% endfor %}
      {% if site.display_categories.size > 0 and site.display_tags.size > 0 %}
        <li aria-hidden="true">&bull;</li>
      {% endif %}
      {% for category in site.display_categories %}
        <li>
          <i class="fa-solid fa-tag fa-sm"></i> <a href="{{ category | slugify | prepend: '/blog/category/' | relative_url }}">{{ category }}</a>
        </li>
        {% unless forloop.last %}
          <li aria-hidden="true">&bull;</li>
        {% endunless %}
      {% endfor %}
    </ul>
  </div>
  {% endif %}

{% assign featured_posts = site.posts | where: "featured", "true" %}
{% if featured_posts.size > 0 %}
<br>

<div class="container featured-posts">
{% assign is_even = featured_posts.size | modulo: 2 %}
<div class="row row-cols-1 row-cols-md-{% if featured_posts.size <= 2 or is_even == 0 %}2{% else %}3{% endif %}">
{% for post in featured_posts %}
<div class="col mb-4">
<a href="{{ post.url | relative_url }}">
<div class="card hoverable">
<div class="row g-0">
<div class="col-md-12">
<div class="card-body">
<div class="float-right">
<i class="fa-solid fa-thumbtack fa-xs"></i>
</div>
<h3 class="card-title text-lowercase">{% include post_theme.liquid post=post %}{% if post_theme != '' %}<img class="post-theme-icon" src="{{ '/assets/anim/papers/' | append: post_theme | append: '-sm.webp' | relative_url }}" alt="{{ post_theme_label }}" title="{{ post_theme_label }}" width="28" height="28" loading="lazy">{% endif %}{{ post.title }}</h3>
<p class="card-text">{{ post.description }}</p>

                    {% if post.external_source == blank %}
                      {% assign read_time = post.content | number_of_words | divided_by: 180 | plus: 1 %}
                    {% else %}
                      {% assign read_time = post.feed_content | strip_html | number_of_words | divided_by: 180 | plus: 1 %}
                    {% endif %}
                    {% assign year = post.date | date: "%Y" %}

                    <p class="post-meta">
                      {{ read_time }} min read &nbsp; &middot; &nbsp;
                      <span><i class="fa-solid fa-calendar fa-sm"></i> {{ year }}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </a>
        </div>
      {% endfor %}
      </div>
    </div>
    <hr>

{% endif %}

<div class="people-view-toggle" id="blog-toggle" role="group" aria-label="Choose how blog posts are shown" hidden>
  <button type="button" data-view="map" class="is-active">Map view</button>
  <button type="button" data-view="list">List view</button>
</div>

<div class="blog-map" id="blog-map" hidden>
  <div class="blog-map-stage">
    {% include world_map.svg %}
    {% comment %} site.posts is newest first; --z stacks the photos so the most recent post is on top where photos overlap {% endcomment %}
    {% for post in site.posts %}
      {% if post.map_lat and post.map_lng %}
        {% assign pin_left = post.map_lng | plus: 180.0 | divided_by: 3.6 %}
        {% assign pin_top = 85.0 | minus: post.map_lat | divided_by: 1.45 %}
        {% assign pin_person = site.profiles | where: "slug", post.map_author | first %}
        {% assign pin_img = pin_person.img | remove: '.jpg' | remove: '.jpeg' | remove: '.png' | append: '-480.webp' %}
        {% assign pin_focus = pin_person.img_focus | default: "50,35,1" | split: "," %}
        <a class="blog-pin" href="{{ post.url | relative_url }}" style="left: {{ pin_left | round: 2 }}%; top: {{ pin_top | round: 2 }}%; --z: {{ forloop.rindex }};" aria-label="{{ post.title | escape }}, {{ post.map_location | escape }}">
          {% if pin_person.img %}<img src="{{ pin_img | relative_url }}" alt="" style="object-position: {{ pin_focus[0] }}% {{ pin_focus[1] }}%;" loading="lazy">{% endif %}
          {% include post_theme.liquid post=post %}{% if post_theme != '' %}<span class="blog-pin-theme" aria-hidden="true"><img src="{{ '/assets/anim/papers/' | append: post_theme | append: '-sm.webp' | relative_url }}" alt="" width="18" height="18" loading="lazy"></span>{% endif %}
          <span class="blog-pin-label">{{ post.title }}<small>{{ post.map_location }} · {{ post.date | date: '%B %Y' }}</small></span>
        </a>
      {% endif %}
    {% endfor %}
  </div>
  <p class="blog-map-note">Each photo indicates the location of focus for the blog post. Hover over to see the post and click to read it.</p>
</div>
<script defer src="{{ '/assets/js/blog-map.js' | relative_url | bust_file_cache }}" data-detail="{{ '/assets/json/blog-map-detail.json' | relative_url }}"></script>

<div id="blog-list">

  <ul class="post-list">

    {% if page.pagination.enabled %}
      {% assign postlist = paginator.posts %}
    {% else %}
      {% assign postlist = site.posts %}
    {% endif %}

    {% for post in postlist %}

    {% if post.external_source == blank %}
      {% assign read_time = post.content | number_of_words | divided_by: 180 | plus: 1 %}
    {% else %}
      {% assign read_time = post.feed_content | strip_html | number_of_words | divided_by: 180 | plus: 1 %}
    {% endif %}
    {% assign year = post.date | date: "%Y" %}
    {% assign tags = post.tags | join: "" %}
    {% assign categories = post.categories | join: "" %}

    <li>

{% if post.thumbnail %}

<div class="row">
          <div class="col-sm-9">
{% endif %}
        <h3>
        {% include post_theme.liquid post=post %}{% if post_theme != '' %}<img class="post-theme-icon" src="{{ '/assets/anim/papers/' | append: post_theme | append: '-sm.webp' | relative_url }}" alt="{{ post_theme_label }}" title="{{ post_theme_label }}" width="28" height="28" loading="lazy">{% endif %}
        {% if post.redirect == blank %}
          <a class="post-title" href="{{ post.url | relative_url }}">{{ post.title }}</a>
        {% elsif post.redirect contains '://' %}
          <a class="post-title" href="{{ post.redirect }}" target="_blank">{{ post.title }}</a>
          <svg width="2rem" height="2rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
            <path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path>
          </svg>
        {% else %}
          <a class="post-title" href="{{ post.redirect | relative_url }}">{{ post.title }}</a>
        {% endif %}
      </h3>
      <p>{{ post.description }}</p>
      <p class="post-meta">
        {{ read_time }} min read &nbsp; &middot; &nbsp;
        {{ post.date | date: '%B %d, %Y' }}
        {% if post.external_source %}
        &nbsp; &middot; &nbsp; {{ post.external_source }}
        {% endif %}
      </p>
      <p class="post-tags">
        <a href="{{ year | prepend: '/blog/' | prepend: site.baseurl}}">
          <i class="fa-solid fa-calendar fa-sm"></i> {{ year }} </a>

          {% if tags != "" %}
          &nbsp; &middot; &nbsp;
            {% for tag in post.tags %}
            <a href="{{ tag | slugify | prepend: '/blog/tag/' | prepend: site.baseurl}}">
              <i class="fa-solid fa-hashtag fa-sm"></i> {{ tag }}</a>
              {% unless forloop.last %}
                &nbsp;
              {% endunless %}
              {% endfor %}
          {% endif %}

          {% if categories != "" %}
          &nbsp; &middot; &nbsp;
            {% for category in post.categories %}
            <a href="{{ category | slugify | prepend: '/blog/category/' | prepend: site.baseurl}}">
              <i class="fa-solid fa-tag fa-sm"></i> {{ category }}</a>
              {% unless forloop.last %}
                &nbsp;
              {% endunless %}
              {% endfor %}
          {% endif %}
    </p>

{% if post.thumbnail %}

</div>

  <div class="col-sm-3">
    {% assign thumb_base = post.thumbnail | remove: '.jpeg' | remove: '.jpg' | remove: '.png' %}
    <picture style="display: contents">
      <source srcset="{{ thumb_base | relative_url }}-480.webp" type="image/webp">
      <img class="card-img" src="{{post.thumbnail | relative_url}}" style="object-fit: cover; height: 90%" alt="" loading="lazy">
    </picture>
  </div>
</div>
{% endif %}
    </li>

    {% endfor %}

  </ul>

{% if page.pagination.enabled %}
{% include pagination.liquid %}
{% endif %}

</div>

<script>
  // Blog page: switch between the world map and the list of posts.
  (function () {
    var toggle = document.getElementById("blog-toggle"), map = document.getElementById("blog-map"), list = document.getElementById("blog-list");
    if (!toggle || !map || !list || !map.querySelector(".blog-pin")) return;
    var onFirstPage = !/\/page\//.test(location.pathname);
    function show(view) {
      map.hidden = view !== "map";
      list.hidden = view === "map";
      Array.prototype.forEach.call(toggle.querySelectorAll("button"), function (b) {
        b.classList.toggle("is-active", b.getAttribute("data-view") === view);
      });
      try { localStorage.setItem("treangenlab-blog-view", view); } catch (e) {}
    }
    var saved = null;
    try { saved = localStorage.getItem("treangenlab-blog-view"); } catch (e) {}
    toggle.hidden = false;
    show(onFirstPage && saved !== "list" ? "map" : "list");
    toggle.addEventListener("click", function (ev) {
      var b = ev.target.closest("button");
      if (b) show(b.getAttribute("data-view"));
    });
  })();
</script>

</div>
