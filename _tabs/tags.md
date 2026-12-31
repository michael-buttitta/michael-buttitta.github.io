---
layout: archive
title: Tags
description: Browse posts by tag.
order: 3
---

<ul class="archive-list">
  {% for tag in site.tags %}
    {% assign slug = tag[0] | slugify %}
    <li>
      <a href="{{ '/tags/' | append: slug | append: '/' | relative_url }}">{{ tag[0] | escape }}</a>
      <span class="archive-count">{{ tag[1].size }} post{% if tag[1].size != 1 %}s{% endif %}</span>
    </li>
  {% endfor %}
</ul>
