# scroll-to-element

Smooth scrolls to element of the specified selector or element reference with optional offset, scroll-positon, easing, and duration. Takes into account document height for elements low on the page.

[![NPM](https://nodei.co/npm/scroll-to-element.png)](https://nodei.co/npm/scroll-to-element/)

## `scrollToElement(selector, <options>)`
##### Valid options:

###### offset : *number*

> Add an additional offset to the final position. if
> \> 0 then page is moved to the bottom otherwise the page is moved to the top.

###### align : *string*

> Alignment of the element in the resulting viewport. Can be
> one of `'top'`, `'middle'` or `'bottom'`. Defaulting to `'top'`.

###### ease : *string*

> Easing function defaulting to "out-circ" (view [ease](https://github.com/component/ease) for more)

###### duration : *number*

> Animation duration defaulting to `1000`

##### Callback support

> scrollToElement emits an `end` event when the scroll animation is complete, and can be optionally consumed to perform a callback.


## EXAMPLE

```js
var scrollToElement = require('scroll-to-element');

scrollToElement('#id');

// with options
scrollToElement('.className', {
	offset: 0,
	ease: 'out-bounce',
	duration: 1500
}).on('end', () => {
	console.log('Done scrolling!');
});

// or if you already have a reference to the element
var elem = document.querySelector('.className');
scrollToElement(elem, {
	offset: 0,
	ease: 'out-bounce',
	duration: 1500
});
```

## LICENSE

MIT

## Modules and types

CommonJS and ES modules both use the same function. TypeScript declarations
are included. A missing element returns undefined. For a bare numeric ID
such as #123-item you can pass the string directly. Use CSS.escape for
special characters in compound selectors.

```js
import scrollToElement from 'scroll-to-element';

scrollToElement('#123-item', { align: 'middle' })?.once('end', () => {
  console.log('Scroll complete');
});
```

## Development

Run `npm ci` and `npm test` with Node 22 or newer.
Run `npm run test:browser` with Google Chrome installed to test the standalone
browser bundle. Running `npm pack` rebuilds `build/scrollToElement.js`.
