/**
 * Outline of cornice G12 (265 × 200 mm). Traced from the client's own technical drawing,
 * then fitted with curves through the traced points to remove pixel steps.
 * Runs from the ceiling edge down to the wall, in a 637 × 637 box.
 */
export const G12_SIZE = 637;
const OUTLINE = "637 0V47C600 48 568 64 554 90C541 116 542 132 529 157C515 186 488 210 442 219V336H327V340H303C303 362 296 368 272 374C246 381 232 390 230 417H210V542H119V558H102C101 594 84 619 34 621V637";
export const G12_EDGE = `M${OUTLINE}`;
export const G12_SOLID = `M-2 0H${OUTLINE.replace(" 0V", "V")}H-2Z`;
