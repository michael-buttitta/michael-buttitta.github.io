---
layout: archive
title: Categories
description: Browse posts by category.
order: 2
---

<ul class="archive-list">
  {% for category in site.categories %}
    {% assign slug = category[0] | slugify %}
    <li>
      <a href="{{ '/categories/' | append: slug | append: '/' | relative_url }}">{{ category[0] | escape }}</a>
      <span class="archive-count">{{ category[1].size }} post{% if category[1].size != 1 %}s{% endif %}</span>
    </li>
  {% endfor %}
</ul>
