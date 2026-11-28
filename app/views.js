// HTML for the deal list and the deal detail page. Every value is escaped
// before it goes into the page, so a deal's text can never break the markup.

import { sameProductAtOtherStores } from "./deals.js";

export const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const usd = (n) =>
  "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);

export const saved = (d) => d.was - d.price;

export const checkedAt = (iso) =>
  new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  }) + " UTC";

const SIGNAL_LABEL = {
  "new-low": "New low",
  strong: "Strong price",
  routine: "Routine deal",
};

export function signalChip(d) {
  return `<span class="signal signal-${d.signal}">${SIGNAL_LABEL[d.signal]}</span>`;
}

export function storeChip(store) {
  return `<span class="store store-${store.toLowerCase().replace(/[^a-z]/g, "")}">${escape(store)}</span>`;
}

export function dealCard(d) {
  return `<article class="card">
  <div class="card-top">${storeChip(d.store)}<span class="cat">${escape(d.category)}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="prices"><span class="now">${usd(d.price)}</span> <s>${usd(d.was)}</s> <span class="off">-${percentOff(d)}%</span></p>
  <p class="save">You save ${usd(saved(d))}</p>
  <p>${signalChip(d)} <span class="evidence">${escape(d.evidence)}</span></p>
  <p class="meta">Checked ${checkedAt(d.checked)} &middot; ${escape(d.source)}</p>
  <p><a class="buy" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} &rarr;</a></p>
</article>`;
}

export function dealRows(list) {
  if (list.length === 0) {
    return `<p class="empty">No deal matches those filters. Try clearing the search or picking another category.</p>`;
  }
  return `<div class="grid">${list.map(dealCard).join("")}</div>`;
}

export function detailPage(d) {
  const others = sameProductAtOtherStores(d);
  const compare = others.length
    ? `<section class="compare"><h2>Same product at other stores</h2><ul>${others
        .map(
          (o) =>
            `<li>${storeChip(o.store)} <strong>${usd(o.price)}</strong> <s>${usd(o.was)}</s> (-${percentOff(o)}%) &mdash; <a href="${escape(o.url)}" target="_blank" rel="noopener">View at ${escape(o.store)}</a> ${signalChip(o)}</li>`,
        )
        .join("")}</ul></section>`
    : "";
  return `<p><a class="back" href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top">${storeChip(d.store)}<span class="cat">${escape(d.category)}</span></div>
  <h1>${escape(d.title)}</h1>
  <p class="prices big"><span class="now">${usd(d.price)}</span> <s>${usd(d.was)}</s> <span class="off">-${percentOff(d)}%</span></p>
  <p class="save">You save ${usd(saved(d))} off the usual price.</p>
  <p>${signalChip(d)} <span class="evidence">${escape(d.evidence)}</span></p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${percentOff(d)}% off</dd>
    <dt>Price checked</dt><dd>${checkedAt(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p><a class="buy big-buy" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} &rarr;</a></p>
  ${compare}
</article>`;
}

export function notFoundPage() {
  return `<h1>Deal not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
