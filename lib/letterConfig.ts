// ---------------------------------------------------------------------------
//  Owner-editable birthday letter configuration
// ---------------------------------------------------------------------------
//  This is the SINGLE SOURCE OF TRUTH for the message that gets "hand-written"
//  in Scene 2/3. Edit the text below, or use the in-app editor at /admin which
//  saves the message to localStorage and overrides these defaults at runtime.
//
//  IMPORTANT: The animation writes EXACTLY this text, character by character,
//  with no skipping or shortening. Line breaks ("\n") are preserved and the
//  writing hand pauses slightly at each new line and at punctuation.
// ---------------------------------------------------------------------------

export interface LetterConfig {
  /** Name shown in the intro and finale. */
  name: string;
  /** The full letter body that is hand-written. */
  message: string;
  /** The handwritten signature that appears once the letter is complete. */
  signature: string;
  /** Small caption under the signature (optional). */
  signatureCaption: string;
}

export const defaultLetter: LetterConfig = {
  name: "Hoor",
  message: `To my dearest Hoor,

On your special day, I just want you to know how incredibly special you are to me.

Your smile makes ordinary moments beautiful, and your presence brings happiness into my life.

I hope this new chapter brings you endless happiness, beautiful memories and everything your heart wishes for.

Never stop smiling, never stop dreaming, and always remember how precious you are.

Happy Birthday, Hoor. You deserve all the love and happiness in the world.

With all my love.`,
  signature: "Your Name",
  signatureCaption: "forever & always",
};

/** localStorage key used by the /admin editor. */
export const LETTER_STORAGE_KEY = "hoor-birthday-letter-v1";
