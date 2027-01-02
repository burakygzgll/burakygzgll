<div align="center">

# Burak Yağız Güllü

**Elektrik-Elektronik Mühendisliği Son Sınıf Öğrencisi · RF ve Mikrodalga Tasarımı · Tam Dalga EM Simülasyon · Yüksek Frekanslı PCB**

[English](README.md) · [Türkçe](README.tr.md)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/gulluburakyagiz/)
[![E-posta](https://img.shields.io/badge/E--posta-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:gulluburakyagiz@gmail.com)

</div>

---

**Çankaya Üniversitesi** Elektrik-Elektronik Mühendisliği son sınıf öğrencisiyim (planlanan mezuniyet Şubat 2027). Odak alanlarım **RF ve mikrodalga sistem tasarımı**, **tam dalga elektromanyetik simülasyon** ve **çok katmanlı yüksek frekanslı PCB tasarımıdır**. Daha önce **SDT Uzay ve Savunma Teknolojileri** bünyesinde **RF ve Sistem Mühendisliği Stajyeri** olarak Cadence AWR VSS ortamında 2.425 GHz çift kademeli süperheterodin QPSK alıcı ön katı ve kaskad RF link bütçesi modellemesi yaptım. Ayrıca açık kaynaklı EDA ve donanım otomasyon araçları geliştiriyorum.

## Öne Çıkan Donanım ve RF Projeleri

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/burakygzgll/5.8ghz-2x2-patch-array">
        <img src="https://raw.githubusercontent.com/burakygzgll/5.8ghz-2x2-patch-array/main/pcb/fab_jlcpcb/Proje1A_3D_Top.png" alt="5.8 GHz 2x2 Mikroşerit Yama Anten Dizisi 3B PCB" width="100%" />
      </a>
      <br />
      <b><a href="https://github.com/burakygzgll/5.8ghz-2x2-patch-array">5.8 GHz 2×2 Mikroşerit Yama Anten Dizisi</a></b>
      <br />
      <sub><b>Ansys HFSS · PyAEDT · KiCad 9 (2 Katman ENIG)</b></sub>
      <br />
      Kurumsal beslemeli 5.8 GHz ISM bandı dizi (5.80 GHz'de <code>S11 = -12.77 dB</code>; FR-4 <code>εr = 4.2–4.6</code> aralığında <code>&lt; -10.5 dB</code>), Rogers RO4350B altlık karşılaştırması ve üretime hazır <code>68 × 68 mm</code> RF PCB.
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/burakygzgll/fm-superhet-receiver">
        <img src="https://raw.githubusercontent.com/burakygzgll/fm-superhet-receiver/main/kicad/fab_jlcpcb/Proje1B_3D_Top.png" alt="FM Süperheterodin Alıcı 4 Katmanlı PCB" width="100%" />
      </a>
      <br />
      <b><a href="https://github.com/burakygzgll/fm-superhet-receiver">FM Bandı (88–108 MHz) Süperheterodin Alıcı ve 24-Bit ADC</a></b>
      <br />
      <sub><b>Cadence AWR · LTspice · KiCad 9 (4 Katman) · ESP32-S3</b></sub>
      <br />
      Kaskad RF ön katı (<code>+13.54 dB</code> kazanç, <code>S11 &lt; -13.59 dB</code>, <code>48.7 dB</code> imaj bastırma, 3 GHz'e kadar <code>MAR-6+</code> LNA <code>K &gt; 2.79</code>), <code>114.6 dB</code> SNR AAF ve USB-C üzerinden 24-bit I2S canlı Python FFT akışı.
    </td>
  </tr>
</table>

### Açık Kaynak EDA ve Donanım Araçları

- **[e-komponent-mcp](https://github.com/burakygzgll/e-komponent-mcp)** — Otomatik elektronik parça arama, KDV/gümrük dahil TL fiyat, yerel/Digi-Key stok kontrolü, toplu BOM maliyet analizi ve yerel PDF datasheet pinout çıkarımı sunan 10 araçlık açık kaynak **TypeScript** MCP sunucusu.

## Teknik Yığın

| Alan | Araçlar ve Yetkinlikler |
| :--- | :--- |
| **EM / RF Simülasyon ve EDA** | Ansys HFSS, PyAEDT, Cadence AWR (Microwave Office, VSS, AXIEM), Altium Designer, KiCad, LTspice, MATLAB / Simulink, Proteus |
| **RF ve Laboratuvar Ölçüm Cihazları** | Vektör Ağ Analizörü (VNA), Vektör Sinyal Analizörü (VSA), Spektrum Analizörü, Osiloskop, Fonksiyon Jeneratörü, Dijital Multimetre |
| **Programlama ve Gömülü Sistemler** | Python, C++, MATLAB, TypeScript, Node.js, ESP32-S3, Git |

## GitHub Aktivitesi

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/stats-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/stats-light.svg" />
    <img height="165" src="assets/stats-light.svg" alt="Burak Yağız Güllü GitHub İstatistikleri" />
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/langs-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/langs-light.svg" />
    <img height="165" src="assets/langs-light.svg" alt="Burak Yağız Güllü En Çok Kullanılan Diller" />
  </picture>
</p>

## Son Açık Depolar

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
    <img src="https://github.com/burakygzgll/burakygzgll/actions/workflows/update-readme.yml/badge.svg" alt="Update README iş akışı durumu" align="absmiddle" />
  </a>
  &nbsp;·&nbsp;
  <sub><!-- LAST-UPDATED:START -->Son otomatik senkronizasyon: 2027-01-02.<!-- LAST-UPDATED:END --></sub>
</p>
