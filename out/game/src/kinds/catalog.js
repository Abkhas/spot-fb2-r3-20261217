// The catalog of every difference kind the Glaze Keeper's plates can hold:
// one list per family, in the order the codex shows them. Each kind is a
// frozen record from defineKind; the validator counts this list and fails the
// entry when a family is short of its promised number.
import { FAMILY } from './define.js';
import { vesselSilhouette } from './motif/vessel-silhouette.js';
import { rimThickness } from './motif/rim-thickness.js';
import { handleLoop } from './motif/handle-loop.js';
import { spoutLength } from './motif/spout-length.js';
import { footRing } from './motif/foot-ring.js';
import { lidKnob } from './motif/lid-knob.js';
import { stackGap } from './motif/stack-gap.js';
import { motifMissing } from './motif/motif-missing.js';
import { bandStripe } from './motif/band-stripe.js';
import { blossomPetals } from './motif/blossom-petals.js';
import { shelfBracket } from './motif/shelf-bracket.js';
import { crackLine } from './motif/crack-line.js';
import { brushDabs } from './motif/brush-dabs.js';
import { lidSeam } from './motif/lid-seam.js';
import { neckFlare } from './motif/neck-flare.js';
import { kilnDoorBar } from './motif/kiln-door-bar.js';
import { shelfNotch } from './motif/shelf-notch.js';
import { vesselHandleMissing } from './motif/vessel-handle-missing.js';
import { glazeBoundary } from './motif/glaze-boundary.js';
import { knotHole } from './motif/knot-hole.js';
import { tileCorner } from './motif/tile-corner.js';
import { labelTag } from './motif/label-tag.js';
import { handleBridge } from './motif/handle-bridge.js';
import { ashSpeck } from './mark/ash-speck.js';
import { sootSmudge } from './mark/soot-smudge.js';
import { waxDrip } from './mark/wax-drip.js';
import { glazeRun } from './mark/glaze-run.js';
import { hairlineScratch } from './mark/hairline-scratch.js';
import { thumbprint } from './mark/thumbprint.js';
import { flySpeck } from './mark/fly-speck.js';
import { kilnKiss } from './mark/kiln-kiss.js';
import { saltFleck } from './mark/salt-fleck.js';
import { pinHoles } from './mark/pin-holes.js';
import { ironSpot } from './mark/iron-spot.js';
import { chipEdge } from './mark/chip-edge.js';
import { tallyMark } from './mark/tally-mark.js';
import { wetRing } from './mark/wet-ring.js';
import { seamCrack } from './mark/seam-crack.js';
import { spitBlister } from './mark/spit-blister.js';
import { crawlLine } from './mark/crawl-line.js';
import { pinholeCluster } from './mark/pinhole-cluster.js';
import { ashDrift } from './mark/ash-drift.js';
import { fingerSmear } from './mark/finger-smear.js';
import { dustMote } from './mark/dust-mote.js';
import { scrapeLine } from './mark/scrape-line.js';
import { clayFleck } from './mark/clay-fleck.js';
import { shelfPegs } from './count/shelf-pegs.js';
import { waddingBalls } from './count/wadding-balls.js';
import { stiltTriangleFeet } from './count/stilt-triangle-feet.js';
import { coneTicks } from './count/cone-ticks.js';
import { tileDiamonds } from './count/tile-diamonds.js';
import { kilnBrickCourses } from './count/kiln-brick-courses.js';
import { shelfHoles } from './count/shelf-holes.js';
import { glazeDrops } from './count/glaze-drops.js';
import { dragonScales } from './count/dragon-scales.js';
import { lotusPetals } from './count/lotus-petals.js';
import { basketWeave } from './count/basket-weave.js';
import { cloudSwirls } from './count/cloud-swirls.js';
import { plumDots } from './count/plum-dots.js';
import { reedLines } from './count/reed-lines.js';
import { crackleCells } from './count/crackle-cells.js';
import { bossStuds } from './count/boss-studs.js';
import { knotSwirl } from './form/knot-swirl.js';
import { leafCurve } from './form/leaf-curve.js';
import { archShoulder } from './form/arch-shoulder.js';
import { plinthStep } from './form/plinth-step.js';
import { spiralTail } from './form/spiral-tail.js';
import { ribCount } from './form/rib-count.js';
import { lipRoll } from './form/lip-roll.js';
import { kilnMouthArch } from './form/kiln-mouth-arch.js';
import { coneLean } from './form/cone-lean.js';
import { stackLean } from './form/stack-lean.js';
import { handleArch } from './form/handle-arch.js';
import { footFlare } from './form/foot-flare.js';
import { shoulderTilt } from './form/shoulder-tilt.js';
import { rimWave } from './form/rim-wave.js';
import { medallionRing } from './form/medallion-ring.js';
import { waveCrest } from './form/wave-crest.js';
import { shoulderNarrower } from './form/shoulder-narrower.js';
import { bellyBulge } from './form/belly-bulge.js';
import { neckHeight } from './form/neck-height.js';
import { spoutTilt } from './form/spout-tilt.js';
import { lidDome } from './form/lid-dome.js';
import { shelfShadow } from './shade/shelf-shadow.js';
import { wallGloom } from './shade/wall-gloom.js';
import { fireGlow } from './shade/fire-glow.js';
import { rimShine } from './shade/rim-shine.js';
import { bellyLight } from './shade/belly-light.js';
import { floorStain } from './shade/floor-stain.js';
import { vesselTranslucence } from './shade/vessel-translucence.js';
import { shelfEmber } from './shade/shelf-ember.js';
import { kilnBounce } from './shade/kiln-bounce.js';
import { dustHaze } from './shade/dust-haze.js';
import { glazeDepth } from './shade/glaze-depth.js';
import { footDark } from './shade/foot-dark.js';
import { lampPool } from './shade/lamp-pool.js';
import { brickTone } from './shade/brick-tone.js';
import { kilnDoorSeam } from './shade/kiln-door-seam.js';
import { coneTipGlow } from './shade/cone-tip-glow.js';
import { kilnShadow } from './shade/kiln-shadow.js';
import { ashPall } from './shade/ash-pall.js';
import { reedShadow } from './shade/reed-shadow.js';
import { underShelfDark } from './shade/under-shelf-dark.js';
import { warmFalloff } from './shade/warm-falloff.js';
import { coolFill } from './shade/cool-fill.js';
import { shelfTopWear } from './shade/shelf-top-wear.js';
import { candlePool } from './shade/candle-pool.js';
import { kilnMouthGlow } from './shade/kiln-mouth-glow.js';
import { lampShadeShadow } from './shade/lamp-shade-shadow.js';
import { oxbloodPool } from './glaze/oxblood-pool.js';
import { celadonCloud } from './glaze/celadon-cloud.js';
import { tenmokuEdge } from './glaze/tenmoku-edge.js';
import { crackleDensity } from './glaze/crackle-density.js';
import { ashDeposit } from './glaze/ash-deposit.js';
import { copperRedFleck } from './glaze/copper-red-fleck.js';
import { ironBrownStreak } from './glaze/iron-brown-streak.js';
import { junDapple } from './glaze/jun-dapple.js';
import { saltPebble } from './glaze/salt-pebble.js';
import { oilSpot } from './glaze/oil-spot.js';
import { teaDustSpeck } from './glaze/tea-dust-speck.js';
import { flambeStreak } from './glaze/flambé-streak.js';
import { oribeVortex } from './glaze/oribe-vortex.js';
import { blueSplash } from './glaze/blue-splash.js';
import { hareFurStreak } from './glaze/hare-fur-streak.js';
import { kilnSlag } from './glaze/kiln-slag.js';
import { kilnSweat } from './glaze/kiln-sweat.js';
import { decorationFade } from './glaze/decoration-fade.js';
import { underglazeBlot } from './glaze/underglaze-blot.js';
import { waxResistLine } from './glaze/wax-resist-line.js';
import { chatteredEdge } from './glaze/chattered-edge.js';
import { pinholeSheen } from './glaze/pinhole-sheen.js';
import { groundCoatGap } from './glaze/ground-coat-gap.js';
import { copperGreenFlush } from './glaze/copper-green-flush.js';
import { tenmokuBead } from './glaze/tenmoku-bead.js';
import { celadonPool } from './glaze/celadon-pool.js';
import { kilnDustFilm } from './glaze/kiln-dust-film.js';
import { crackleDirection } from './glaze/crackle-direction.js';
import { ashSheen } from './glaze/ash-sheen.js';
import { leatherHardCrease } from './glaze/leather-hard-crease.js';
import { slipTrail } from './glaze/slip-trail.js';

export const KINDS_BY_FAMILY = {
  [FAMILY.motif]: [
    vesselSilhouette, rimThickness, handleLoop, spoutLength, footRing, lidKnob, stackGap, motifMissing,
    bandStripe, blossomPetals, shelfBracket, crackLine, brushDabs, lidSeam, neckFlare,
    kilnDoorBar, shelfNotch, vesselHandleMissing, glazeBoundary, knotHole, tileCorner, labelTag, handleBridge,
  ],
  [FAMILY.mark]: [
    ashSpeck, sootSmudge, waxDrip, glazeRun, hairlineScratch, thumbprint, flySpeck, kilnKiss,
    saltFleck, pinHoles, ironSpot, chipEdge, tallyMark, wetRing, seamCrack, spitBlister,
    crawlLine, pinholeCluster, ashDrift, fingerSmear, dustMote, scrapeLine, clayFleck,
  ],
  [FAMILY.count]: [
    shelfPegs, waddingBalls, stiltTriangleFeet, coneTicks, tileDiamonds, kilnBrickCourses, shelfHoles,
    glazeDrops, dragonScales, lotusPetals, basketWeave, cloudSwirls, plumDots, reedLines, crackleCells, bossStuds,
  ],
  [FAMILY.form]: [
    knotSwirl, leafCurve, archShoulder, plinthStep, spiralTail, ribCount, lipRoll, kilnMouthArch,
    coneLean, stackLean, handleArch, footFlare, shoulderTilt, rimWave, medallionRing, waveCrest,
    shoulderNarrower, bellyBulge, neckHeight, spoutTilt, lidDome,
  ],
  [FAMILY.shade]: [
    shelfShadow, wallGloom, fireGlow, rimShine, bellyLight, floorStain, vesselTranslucence, shelfEmber,
    kilnBounce, dustHaze, glazeDepth, footDark, lampPool, brickTone, kilnDoorSeam, coneTipGlow,
    kilnShadow, ashPall, reedShadow, underShelfDark, warmFalloff, coolFill, shelfTopWear,
    candlePool, kilnMouthGlow, lampShadeShadow,
  ],
  [FAMILY.glaze]: [
    oxbloodPool, celadonCloud, tenmokuEdge, crackleDensity, ashDeposit, copperRedFleck, ironBrownStreak,
    junDapple, saltPebble, oilSpot, teaDustSpeck, flambeStreak, oribeVortex, blueSplash, hareFurStreak,
    kilnSlag, kilnSweat, decorationFade, underglazeBlot, waxResistLine, chatteredEdge, pinholeSheen, groundCoatGap,
    copperGreenFlush, tenmokuBead, celadonPool, kilnDustFilm, crackleDirection, ashSheen, leatherHardCrease, slipTrail,
  ],
};

/** Every kind, family by family, as one flat list. */
export const ALL_KINDS = Object.values(KINDS_BY_FAMILY).flat();

/** How many kinds each family holds. */
export const KIND_COUNTS = Object.fromEntries(
  Object.entries(KINDS_BY_FAMILY).map(([family, kinds]) => [family, kinds.length]),
);

/** A kind by its id, family/name. */
export const KIND_BY_ID = new Map(ALL_KINDS.map((kind) => [kind.id, kind]));
