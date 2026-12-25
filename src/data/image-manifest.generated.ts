/**
 * Автоматически генерируется скриптом `scripts/generate-image-manifest.mjs` при сборке (`prebuild`).
 * Хранит микро-превью `blurDataURL` (~180 байт WebP) для всех реальных файлов в `/public/images/`,
 * обеспечивая мгновенное отображение фото в SSR HTML без задержек гидрации и без лишних 404-запросов для пустых слотов.
 */
export const IMAGE_BLUR_MANIFEST: Readonly<Record<string, string>> = {
  "/images/brand/og-cover.jpg": "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAADQAwCdASoUAAsAPxl0sVCspqSisAgBkCMJYgC7ABQzyl14BC/VkoAA/uwROgfadneWMgQaRTjUIPhiEoIBkPZhFd068f1g0U0mBhrkc8iVTVrTh8VryMz7yG6ikoAA",
  "/images/guides/ara-hero.jpg": "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAACwAwCdASoUAAsAPxlSwVssoyikmAGQIwlAF8kNB3vw2ZilOEebAAD++l+g5k3lYuRFE8Qx3Uws3aQKZGSQvAPm4wCLS79jrI8V4bPQNGaw8y7AAAA=",
  "/images/guides/ara/ara-overview-hero.jpg": "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAACwAwCdASoUAAsAPxlSwVssoyikmAGQIwlAF8kNB3vw2ZilOEebAAD++l+g5k3lYuRFE8Qx3Uws3aQKZGSQvAPm4wCLS79jrI8V4bPQNGaw8y7AAAA=",
  "/images/guides/ara/blue-and-gold-hero.jpg": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAwAwCdASoUAAsALtmMxmMkLKysjIDYSgAAtq01TcmBPAAAAP72idstzug4ZTUUtxQYJRPffAaGx6GfxUv/XeBQBfw7zDsWBELLz0oAAAA=",
  "/images/guides/ara/camelot-hero.jpg": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAACQAwCdASoUAAsAPxlSwVssoyikmAGQIwlAGBuELyMK73P+CbrAAP7uiF8+Xxlo5JL3a2JEvCYzvXEG2Lg/fk6WwSwbZzjRjyshiAAA",
  "/images/guides/ara/catalina-hero.jpg": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAACwAwCdASoUAAsAPxmGtlMsqiUisAgBkCMJZAAAWkg5b3XwPPivAAD+7pE5Xxzt6lQ9xCn+8XJ2R8jZgJavS9HsIZeLi7hMtpAfdZ4pXlJnwAAA",
  "/images/guides/ara/green-winged-hero.jpg": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAACQAwCdASoUAAsAPxl4tFGspyUisAgBkCMJYgAAWp8lGCns3swAAP7uiG1njIJXb0fF/0PwPE/Ag77ozgxKS8vBVmL86Gp7jAA=",
  "/images/guides/ara/harlequin-hero.jpg": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAACQAwCdASoUAAsAPxmAtlKsqKUisAgBkCMJYwAAWk66Tt0x/fEAAP7uh6xMUdYBVMb3vHcLn1d3kZi84HY3rVB6ERE5OoC+fhAWpIkAAAA=",
  "/images/guides/ara/hyacinth-hero.jpg": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADQAwCdASoUAAsAPxl2slCspySisAgBkCMJYwAAWp94PHBxOZMSCAAA/u6IXTCyf15qaJOlyw0CwOwR/vqWLgrkBdgdITB9AAA=",
  "/images/guides/ara/scarlet-hero.jpg": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAABQAgCdASoUAAsABABsJQBibCIKDm6Deigl7oAA/vVvmkyPYAl55bpDpHlnylJDQf36haZmG7AKFEDzeZnfRuXioSiksAAA",
  "/images/guides/caique-hero.jpg": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAACQAwCdASoUAAsAPxlSwVssoyikmAGQIwlAAAuQmch2lhz36ThAAP7uhYtdcBVoMKYa3fxhi3ciIuKeSBTJS6foQA+u/kTFpeAAAA==",
  "/images/guides/caique/black-headed-hero.jpg": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAABQAwCdASoUAAsAPxl4s1CspySisAgBkCMJQAALb9iNcEBTAAD+699mMmhxkgaas8T6+46XTxn/rFpSzwIeCNAsD3KN3ndYAAA=",
  "/images/guides/caique/caique-leaf-surfing.jpg": "data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAADQAwCdASoUAAsAPxl2slEspySisAgBkCMJQBAAALxkwWfi8R56+wAA/uX0yFkIydYL3IHrnt0SzXBZgOq20tDqH18ej1tFSlayYOzY6NwuqlAnvAYcrUbj1JXFSXJ/iyVlTsjwkx2K6xiAAAA=",
  "/images/guides/caique/caique-overview-hero.jpg": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAACQAwCdASoUAAsAPxlSwVssoyikmAGQIwlAAAuQmch2lhz36ThAAP7uhYtdcBVoMKYa3fxhi3ciIuKeSBTJS6foQA+u/kTFpeAAAA==",
  "/images/guides/caique/caique-play-acrobat.jpg": "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAACQAwCdASoUAAsAPxl0slCspqSisAgBkCMJQAAJgyM2FWmwGprwAP7o8OGamRFQRJdDH2G+PeSLnLRet75YfF9tAZb8pparHZFRsB0ox/PCMD3VxuUAUaYA",
  "/images/guides/caique/green-thighed-hero.jpg": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAADQAwCdASoUAAsAPxl4tFGspyUisAgBkCMJYwDDNCG5+EDb0lEbcGAA/uvfM55tKlRuiNfOKhdgiaPyzDk+g4cWbIpT0Li7pziJJMAA",
  "/images/guides/caique/white-bellied-hero.jpg": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADwAwCdASoUAAsAPxl0sVCspqSisAgBkCMJQBjehCpjy4xy9fpEWLDQAP7r4yq8KxdINth8TImDnLTcQFWuUmHtQTQL0JEA1kXVMDsVb4oOAAAA",
  "/images/guides/cockatoo-hero.jpg": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADwAwCdASoUAAsAPxl4tlGspyUisAgBkCMJZwAAXAvE12Bk/OblM7o8AP7ukNjXMuhwkeVuCxqg93sjxKWCcmQjz+tWhSpQVtgAAA==",
  "/images/guides/cockatoo/greater-sulphur-crested-hero.jpg": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADwAwCdASoUAAsAPxl4tlGspyUisAgBkCMJZwAAXAvE12Bk/OblM7o8AP7ukNjXMuhwkeVuCxqg93sjxKWCcmQjz+tWhSpQVtgAAA==",
  "/images/guides/jaco-hero.jpg": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAACQAwCdASoUAAsAPxl0sVCspqSisAgBkCMJYwAAW4VXt7BJpvNAAP7uj3g1Rjl1qdiokdFSzXYzp8/hfGedOtNtsyZWRqLvb/SIRrwA",
  "/images/guides/jaco/congo-hero.jpg": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADQAwCdASoUAAsAPxl8tlCsqCUisAgBkCMJZwDImCG50Hvni0q+8gAA/u6Pcl1Gp8otuFkkhdKZygrVWAz1ncntfPZn9qWUAAA=",
  "/images/guides/jaco/jaco-gallery-cognition.jpg": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADwAgCdASoUAAsAPxl0slCspqSisAgBkCMJZwAAQPu0AAD+6/9GQrL5vZyuDEWrBO1NDNwbTa6j0z+1/D9r+5HST2zaBf5I3g4YwFoswTjdYAAA",
  "/images/guides/jaco/jaco-gallery-duo-comparison.jpg": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAACwAwCdASoUAAsAPxl2slEspySisAgBkCMJZwDG9B6yRBK3ldzrAAD+6/z1xtT83hxKeznEBkY2+CeICltXAIUXgeTvnR30LdPZhJA24qtFAAAA",
  "/images/guides/jaco/jaco-gallery-royal-detail.jpg": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADwAwCdASoUAAsAPxl0sVCspqSisAgBkCMJZQDE2B0mrTykvemvy4YAAP7r/z1qrjrPY9rw/o2k1fkpl19+SL7z4AOoFkJFSms8NGd1G3ygAAAA",
  "/images/guides/jaco/jaco-gallery-wings-tail.jpg": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAADQAwCdASoUAAsAPxl2slEspySisAgBkCMJZQDKACKDRt2vUllTggAA/uy2YfuZFCHkjEqXyfTfRFX2bO6cDa7Sl1b7W4PwqB1LeLAZfgAAAA==",
  "/images/guides/jaco/jaco-overview-hero.jpg": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAACQAwCdASoUAAsAPxl0sVCspqSisAgBkCMJYwAAW4VXt7BJpvNAAP7uj3g1Rjl1qdiokdFSzXYzp8/hfGedOtNtsyZWRqLvb/SIRrwA",
  "/images/guides/jaco/royal-hero.jpg": "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAAAwBACdASoUAAsAPxmAtlKsqKUisAgBkCMJYwDG9GmcrMHkarKlCx+yhAAA/vrq3u94qsGVsosyifkjpVpWnYRE0ciEQ1z+yAcEZxzZ3LUTx8mb+IAAAA==",
  "/images/guides/jaco/timneh-hero.jpg": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAAAwAwCdASoUAAsAPxl0sVCspqSisAgBkCMJZwAAWkRO7uo4AP7r41t8iUI9vzsy8nynJRLXCHzXKT5R8ChPFxnDeq0IAA==",
  "/images/hero/caiques-hero.jpg": "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAADQAwCdASoUAAsAPxl4tlGspyUisAgBkCMJZAAAW4MOvTrlRnWikYAA/u6H5QnTuBwGDtkjC9MX7UUtGd9ri/vKvVWL0v72mXDLSgV7qS95KsF1QnyxSUAAAAA=",
  "/images/parrots/baby-jaco-1.jpg": "data:image/webp;base64,UklGRp4AAABXRUJQVlA4IJIAAABQBQCdASoUABkAPxl+uFQsqCWjKAqpkCMJZwDCgBEcd+0cx3NJ8omjz4CuEy1FpNKnIAAA/ujMuknA5ImQPKajHjmZuaKIQSlPDj6Va37pmlRms85Yi7ta5SSZG1WTwxaAgpGuKivtr0riB+Tu/APQ80tYd3yyw5uAaNdTum1c7RH7bXegZdqM7zuH5COZq00AAA==",
  "/images/parrots/blue-gold-ara-1.jpg": "data:image/webp;base64,UklGRp4AAABXRUJQVlA4IJIAAABwBQCdASoUABkAPxl+t1QsqCWjKAqpkCMJbADCgBBWHjWIkjXMQcoUUnla3IAnzRYDESEAAP7r/o7bRUHDYdc0SRKcs6ZuigIiR2ogRD/16Mg1RI9sAGfQZX6cIfEwHiPnBhF4kPaZU8lB+NFynubdayw98vqVXowsyrkCviHCTHCRbFdWzG4m64ot5Ivr52gAAA==",
  "/images/parrots/hybrid-lori-1.jpg": "data:image/webp;base64,UklGRqgAAABXRUJQVlA4IJwAAAAwBQCdASoUABkAPxmAtFUsqCSjKAqpkCMJaADBzA8u9RZYdWbBCt6XxskAEOi4GbhSQAD+5aIm3FmrYliua8q4AbV4ziYg47XJurRKQTluMO1suaGZ7zNA5I+yJFplX9WiTkxh7U7M31Xos0NDvpZJU8ty4qAPxDFOcWCSobfzHGLBV1hNrFYFBgYjnKOkOo1lkO0WUviIbZ6oAAA="
};
