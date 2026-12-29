---
layout: archive
title: Categories
icon: fas fa-stream
order: 2
---

<ul class="archive-list">
  {% for category in site.categories %}
    <li>
      <a href="{{ '/categories/' | append: category[0] | slugify | append: '/' | relative_url }}">{{ category[0] | escape }}</a>
      <span class="archive-count">{{ category[1].size }} post{% if category[1].size != 1 %}s{% endif %}</span>
    </li>
  {% endfor %}
</ul>
