<div align="center">

# Burak Yağız Güllü

**Electrical & Electronics Engineering Senior · RF & Microwave Design · Full-Wave EM Simulation · High-Frequency PCB**

[English](README.md) · [Türkçe](README.tr.md)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/gulluburakyagiz/)
[![Email](https://img.shields.io/badge/Email-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:gulluburakyagiz@gmail.com)

</div>

---

Electrical & Electronics Engineering senior at **Çankaya University** (expected Feb 2027), focused on **RF & microwave system design**, **full-wave EM simulation**, and **multi-layer high-frequency PCB design**. Previously an **RF & Systems Engineering Intern at SDT Space & Defence Technologies**, where I modeled a 2.425 GHz dual-stage superheterodyne QPSK receiver front-end and cascaded RF link budgets in Cadence AWR VSS. I also build open-source EDA and hardware automation tooling.

## Featured Hardware & RF Projects

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/burakygzgll/5.8ghz-2x2-patch-array">
        <img src="https://raw.githubusercontent.com/burakygzgll/5.8ghz-2x2-patch-array/main/pcb/fab_jlcpcb/Proje1A_3D_Top.png" alt="5.8 GHz 2x2 Microstrip Patch Antenna Array 3D PCB" width="100%" />
      </a>
      <br />
      <b><a href="https://github.com/burakygzgll/5.8ghz-2x2-patch-array">5.8 GHz 2×2 Microstrip Patch Antenna Array</a></b>
      <br />
      <sub><b>Ansys HFSS · PyAEDT · KiCad 9 (2-Layer ENIG)</b></sub>
      <br />
      Corporate-fed 5.8 GHz ISM-band array (<code>S11 = -12.77 dB</code> @ 5.80 GHz; <code>&lt; -10.5 dB</code> across FR-4 <code>εr = 4.2–4.6</code>) + Rogers RO4350B substrate trade-off &amp; fabrication-ready <code>68 × 68 mm</code> RF PCB.
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/burakygzgll/fm-superhet-receiver">
        <img src="https://raw.githubusercontent.com/burakygzgll/fm-superhet-receiver/main/kicad/fab_jlcpcb/Proje1B_3D_Top.png" alt="FM Superheterodyne Receiver 4-Layer PCB" width="100%" />
      </a>
      <br />
      <b><a href="https://github.com/burakygzgll/fm-superhet-receiver">FM Band (88–108 MHz) Superheterodyne Receiver &amp; 24-Bit ADC</a></b>
      <br />
      <sub><b>Cadence AWR · LTspice · KiCad 9 (4-Layer) · ESP32-S3</b></sub>
      <br />
      Cascaded RF front-end (<code>+13.54 dB</code> gain, <code>S11 &lt; -13.59 dB</code>, <code>48.7 dB</code> image rejection, <code>MAR-6+</code> LNA <code>K &gt; 2.79</code> to 3 GHz), <code>114.6 dB</code> SNR AAF, and 24-bit I2S USB-C live Python FFT streaming.
    </td>
  </tr>
</table>

### Open-Source EDA & Hardware Tooling

- **[e-komponent-mcp](https://github.com/burakygzgll/e-komponent-mcp)** — Open-source 10-tool **TypeScript** MCP server for automated electronic component search, landed TRY pricing, local/Digi-Key stock checks, multi-item BOM costing, and local PDF datasheet pinout extraction.

## Technical Stack

| Domain | Tools & Skills |
| :--- | :--- |
| **EM / RF Simulation & EDA** | Ansys HFSS, PyAEDT, Cadence AWR (Microwave Office, VSS, AXIEM), Altium Designer, KiCad, LTspice, MATLAB / Simulink, Proteus |
| **RF & Lab Instrumentation** | Vector Network Analyzer (VNA), Vector Signal Analyzer (VSA), Spectrum Analyzer, Oscilloscope, Function Generator, Digital Multimeter |
| **Programming & Embedded** | Python, C++, MATLAB, TypeScript, Node.js, ESP32-S3, Git |

## GitHub Activity

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/stats-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/stats-light.svg" />
    <img height="165" src="assets/stats-light.svg" alt="Burak Yağız Güllü's GitHub Stats" />
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/langs-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/langs-light.svg" />
    <img height="165" src="assets/langs-light.svg" alt="Burak Yağız Güllü's Top Languages" />
  </picture>
</p>

## Recent Public Repositories

<!-- RECENT-REPOS:START -->
- **[alazpdf](https://github.com/burakygzgll/alazpdf)** — 100% offline desktop PDF workbench (merge, split, view, edit, forms, sign, compress, Office <-> PDF) + built-in TTRPG, Engineering & Obsidian toolkits. Zero uploads. GNU AGPL-3.0. (`Rust`) · ★ 12
- **[lightsaber-controller](https://github.com/burakygzgll/lightsaber-controller)** — 4-layer 20x58mm STM32F411 quad-strip NeoPixel lightsaber soundboard with 20A CSD16325Q5 FET, SmoothSwing IMU, MAX98357A audio & USB-C
- **[e-komponent-mcp](https://github.com/burakygzgll/e-komponent-mcp)** — Open-source Model Context Protocol (MCP) server for e-komponent.com — part search, landed TRY pricing, local/Digi-Key stock, BOM costing & PDF datasheet parsing. (`TypeScript`) · ★ 4
- **[fm-superhet-receiver](https://github.com/burakygzgll/fm-superhet-receiver)** — 4-layer 88-108 MHz FM superheterodyne receiver & 24-bit I2S ADC PCB (Cadence AWR, LTspice, KiCad 9, MAR-6+, Si5351A, SA605D, OPA1656, ESP32-S3). (`Python`)
- **[5.8ghz-2x2-patch-array](https://github.com/burakygzgll/5.8ghz-2x2-patch-array)** — 5.8 GHz ISM-band 2x2 corporate-fed microstrip patch antenna array in Ansys HFSS (FR-4 εr tolerance & Rogers RO4350B study) + 2-layer KiCad 9 RF PCB. (`Python`)
<!-- RECENT-REPOS:END -->

---

<p align="center">
  <a href="https://github.com/burakygzgll/burakygzgll/actions/workflows/update-readme.yml">
    <img src="https://github.com/burakygzgll/burakygzgll/actions/workflows/update-readme.yml/badge.svg" alt="Update README workflow status" align="absmiddle" />
  </a>
  &nbsp;·&nbsp;
  <sub><!-- LAST-UPDATED:START -->Last synced automatically on 2027-01-02.<!-- LAST-UPDATED:END --></sub>
</p>
