---
layout: post
title: Welcome to perovskino.com
description: The commercial Perovskino gets a home of its own. What you will find on the site, how we got here, and what this blog will be about.
author: Emilio J. Juárez-Pérez
---

Today we are opening **perovskino.com**, the home of the commercial Perovskino: a ready-to-use
maximum power point tracker for long-term stability testing of perovskite solar cells and modules.

## How we got here

Perovskino was born in an academic lab. We built the first prototype in 2019 to solve a problem we
kept running into while studying perovskite stability: voltage-driven trackers struggle with
strongly hysteretic devices, and commercial alternatives cost so much per channel that small labs
cannot collect the statistics that stability work needs.

The answer was a pseudo-galvanostatic tracker, cheap enough to give every device its own channel.
We published the design openly in 2024 in *Cell Reports Physical Science* and *STAR Protocols*,
and the academic version has been tracking cells and modules outdoors ever since, on our ParaSol
platform in Zaragoza and with partners in Europe and Japan.

Many groups then asked us for units they would not have to build themselves. The commercial
Perovskino, developed together with [HOWLab](https://howlab.i3a.es/) (I3A, Universidad de Zaragoza),
is our answer: the same tracking method in a new architecture, assembled, tested and connected,
with WiFi and a cloud dashboard where your data stay in your own account.

![Real data from a commercial Perovskino on ParaSol: MPP tracking interrupted by a backward/forward J–V check]({{ '/assets/img/figure-mppt-jv.svg' | relative_url }})

## What you will find here

- **[The models]({{ '/' | relative_url }}#models)**: LowPower, LowPower HV and HighPower, plus
  Very High Power built on demand, and a small tool that tells you which one fits your device.
- **[A live demo]({{ '/' | relative_url }}#live)**: a perovskite module running right now on a
  commercial Perovskino on the ParaSol rooftop.
- **[Our test sites]({{ '/' | relative_url }}#sites)**: ParaSol in Zaragoza and ParaSoru at OIST
  in Okinawa, open to outdoor campaigns as service contracts.
- **[A quote form]({{ '/' | relative_url }}#contact)**, if you want trackers or a campaign.

## What this blog will be about

We will use this blog for short, practical posts:

- news about the trackers, the firmware and the cloud dashboard;
- field notes from ParaSol and ParaSoru: what months of outdoor data teach about perovskite
  degradation, encapsulation and the weather;
- application notes on measuring stability well: J–V checks in both scan directions, following
  hysteresis over time, ISOS outdoor protocols and the pitfalls we have hit along the way.

If there is a topic you would like us to cover, or you simply want to talk about measuring your
devices outdoors, write to us at [info@perovskino.com](mailto:info@perovskino.com).

Welcome, and thanks for stopping by.
