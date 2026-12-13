/* Small fallbacks so the shop and portals still load on older phones and browsers
   (for example iOS 15 Safari, which has no AbortSignal.timeout). Loaded before every other script. */
(function () {
    'use strict';
    if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout !== 'function' && typeof AbortController === 'function') {
        AbortSignal.timeout = function (ms) {
            const controller = new AbortController();
            setTimeout(function () {
                let reason;
                try { reason = new DOMException('The operation timed out.', 'TimeoutError'); } catch (e) { reason = new Error('The operation timed out.'); }
                controller.abort(reason);
            }, ms);
            return controller.signal;
        };
    }
    if (typeof Object.hasOwn !== 'function') {
        Object.hasOwn = function (object, key) { return Object.prototype.hasOwnProperty.call(object, key); };
    }
    const cryptoObject = window.crypto || window.msCrypto;
    if (cryptoObject && typeof cryptoObject.randomUUID !== 'function' && typeof cryptoObject.getRandomValues === 'function') {
        cryptoObject.randomUUID = function () {
            const bytes = cryptoObject.getRandomValues(new Uint8Array(16));
            bytes[6] = (bytes[6] & 0x0f) | 0x40; bytes[8] = (bytes[8] & 0x3f) | 0x80;
            const hex = Array.from(bytes, function (b) { return b.toString(16).padStart(2, '0'); }).join('');
            return hex.slice(0, 8) + '-' + hex.slice(8, 12) + '-' + hex.slice(12, 16) + '-' + hex.slice(16, 20) + '-' + hex.slice(20);
        };
    }
})();
