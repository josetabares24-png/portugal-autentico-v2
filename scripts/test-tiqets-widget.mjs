import test from "node:test";
import assert from "node:assert/strict";
import { BLOG_BOOKING_PLACEMENTS } from "../src/data/blog-booking-placements.ts";
import { resolveBookingBlocks } from "../src/lib/booking-blocks.ts";
import { tiqetsProductIdFromUrl } from "../src/lib/affiliate.ts";

// D-105: piloto del widget de disponibilidad de Tiqets.
const PILOT = {
  "palacio-da-pena-entradas": "1120392",
  "monasterio-jeronimos-entradas": "1012358",
};

const allBlocks = Object.entries(BLOG_BOOKING_PLACEMENTS).flatMap(([slug, placements]) =>
  resolveBookingBlocks(slug, placements, "blog").map((block) => ({ slug, block })),
);

test("product id comes from the Tiqets product URL only", () => {
  assert.equal(
    tiqetsProductIdFromUrl("https://www.tiqets.com/es/atracciones-sintra-c76496/entradas-para-palacio-nacional-da-pena-y-parque-entrada-p1120392/?partner=x&tq_campaign=y"),
    "1120392",
  );
  assert.equal(tiqetsProductIdFromUrl("https://www.getyourguide.es/lisboa-l42/tour-t67767/"), null);
  assert.equal(tiqetsProductIdFromUrl("https://www.tiqets.com/es/atracciones-lisboa-c76528/"), null);
  assert.equal(tiqetsProductIdFromUrl("no es una url"), null);
});

test("the widget appears only in the two pilot guides", () => {
  const withWidget = allBlocks.filter(({ block }) => block.tiqetsWidget);
  assert.deepEqual(withWidget.map(({ slug }) => slug).sort(), Object.keys(PILOT).sort());
});

test("each widget sells the same Tiqets product as its button, with its own campaign", () => {
  for (const { slug, block } of allBlocks.filter(({ block }) => block.tiqetsWidget)) {
    assert.equal(block.partner, "tiqets");
    assert.equal(block.tiqetsWidget.productId, PILOT[slug]);
    assert.equal(block.tiqetsWidget.productId, tiqetsProductIdFromUrl(block.url));
    assert.equal(new URL(block.url).searchParams.get("tq_campaign"), `web_blog_${slug}`);
    assert.equal(block.tiqetsWidget.campaign, `web_blog_${slug}_widget`);
  }
});

test("GetYourGuide widgets are untouched and never carry a Tiqets widget", () => {
  const gyg = allBlocks.filter(({ block }) => block.gygWidget);
  assert.equal(gyg.length, 7);
  for (const { block } of gyg) assert.equal(block.tiqetsWidget, undefined);
});
