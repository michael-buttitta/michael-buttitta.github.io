---
layout: archive
title: Tags
icon: fas fa-tags
order: 3
---

<ul class="archive-list">
  {% for tag in site.tags %}
    <li>
      <a href="{{ '/tags/' | append: tag[0] | slugify | append: '/' | relative_url }}">{{ tag[0] | escape }}</a>
      <span class="archive-count">{{ tag[1].size }} post{% if tag[1].size != 1 %}s{% endif %}</span>
    </li>
  {% endfor %}
</ul>
