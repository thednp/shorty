# API

This reference covers the public utility functions. String constants, event names, and keyboard key values are listed in the [main README](../README.md) and in [`src/strings`](../src/strings).

## Attributes (src/attr)

### getAttribute

Shortcut for `Element.getAttribute()` method.

- **Syntax**: `getAttribute(element, attribute)`
- **Kind**: global function
- **Returns**: `string` | `null`

| Param     | Type          | Description    |
| --------- | ------------- | -------------- |
| element   | `HTMLElement` | target element |
| attribute | `string`      | attribute name |

### getAttributeNS

Shortcut for `Element.getAttributeNS()` method.

- **Syntax**: `getAttributeNS(namespace, element, attribute)`
- **Kind**: global function
- **Returns**: `string` | `null`

| Param     | Type          | Description         |
| --------- | ------------- | ------------------- |
| namespace | `string`      | attribute namespace |
| element   | `HTMLElement` | target element      |
| attribute | `string`      | attribute name      |

### hasAttribute

Shortcut for `Element.hasAttribute()` method.

- **Kind**: global function
- **Syntax**: `hasAttribute(element, attribute)`
- **Returns**: `boolean`

| Param     | Type          | Description    |
| --------- | ------------- | -------------- |
| element   | `HTMLElement` | target element |
| attribute | `string`      | attribute name |

### hasAttributeNS

Shortcut for `Element.hasAttributeNS()` method.

**Kind**: global function

- **Syntax**: `hasAttributeNS(namespace, element, attribute)`
- **Returns**: `boolean`

| Param     | Type          | Description         |
| --------- | ------------- | ------------------- |
| namespace | `string`      | attribute namespace |
| element   | `HTMLElement` | target element      |
| attribute | `string`      | attribute name      |

### removeAttribute

Shortcut for `Element.removeAttribute()` method.

- **Kind**: global function
- **Syntax**: `removeAttribute(element, attribute)`
- **Returns**: `void`

| Param     | Type          | Description    |
| --------- | ------------- | -------------- |
| element   | `HTMLElement` | target element |
| attribute | `string`      | attribute name |

### removeAttributeNS

Shortcut for `Element.removeAttributeNS()` method.

- **Kind**: global function
- **Syntax**: `removeAttributeNS(namespace, element, attribute)`
- **Returns**: `void`

| Param     | Type          | Description         |
| --------- | ------------- | ------------------- |
| namespace | `string`      | attribute namespace |
| element   | `HTMLElement` | target element      |
| attribute | `string`      | attribute name      |

### setAttribute

Shortcut for `Element.setAttribute()` method.

- **Kind**: global function
- **Syntax**: `setAttribute(element, attribute, value)`
- **Returns**: `void`

| Param     | Type          | Description     |
| --------- | ------------- | --------------- |
| element   | `HTMLElement` | target element  |
| attribute | `string`      | attribute name  |
| value     | `string`      | attribute value |

### setAttributeNS

Shortcut for `Element.setAttributeNS()` method.

- **Kind**: global function
- **Syntax**: `setAttributeNS(namespace, element, attribute, value)`
- **Returns**: `void`

| Param     | Type          | Description         |
| --------- | ------------- | ------------------- |
| namespace | `string`      | attribute namespace |
| element   | `HTMLElement` | target element      |
| attribute | `string`      | attribute name      |
| value     | `string`      | attribute value     |

## Blocks (src/blocks)

### documentBody

A global namespace for `document.body`.

- **Kind**: global constant

### documentElement

A global namespace for `document.documentElement` or the `<HTML>`.

- **Kind**: global constant

### documentHead

A global namespace for `document.head`.

- **Kind**: global constant

## Boolean (src/boolean)

### isApple

Checks if the current browser is an Apple browser.

- **Kind**: global function
- **Syntax**: `isApple()`
- **Returns**: `boolean` - the query result

### isFirefox

Checks if the current browser is a Gecko browser. When this utility was written, Gecko did not support `userAgentData`.

- **Kind**: global function
- **Syntax**: `isFirefox()`
- **Returns**: `boolean` - the query result

### isMobile

Checks if the current device is a mobile device.

- **Kind**: global function
- **Syntax**: `isMobile()`
- **Returns**: `boolean` - the query result

### isWebKit

Checks if the current browser is a WebKit browser.

- **Kind**: global function
- **Syntax**: `isWebKit()`
- **Returns**: `boolean` - the query result

### prefersReducedMotion

Checks if the user prefers reduced motion.

- **Kind**: global function
- **Syntax**: `prefersReducedMotion()`
- **Returns**: `boolean` - the query result

### support3DTransform

Checks if the current browser supports CSS3 3D transforms.

- **Kind**: global function
- **Syntax**: `support3DTransform()`
- **Returns**: `boolean` - the query result

### supportAnimation

Checks if the current browser supports CSS3 animations.

- **Kind**: global function
- **Syntax**: `supportAnimation()`
- **Returns**: `boolean` - the query result

### supportPassive

Checks if the current browser supports passive event listeners. In general, event options are not suited for scroll prevention.

- **Kind**: global function
- **Syntax**: `supportPassive()`
- **Returns**: `boolean` - the query result
- **See**: https://github.com/WICG/EventListenerOptions/blob/gh-pages/explainer.md#feature-detection

### supportTouch

Checks if the current browser supports touch events.

- **Kind**: global function
- **Syntax**: `supportTouch()`
- **Returns**: `boolean` - the query result

### supportTransform

Checks if the current browser supports CSS3 transforms.

- **Kind**: global function
- **Syntax**: `supportTransform()`
- **Returns**: `boolean` - the query result

### supportTransition

Checks if the current browser supports CSS3 transitions.

- **Kind**: global function
- **Syntax**: `supportTransition()`
- **Returns**: `boolean` - the query result

## Class (src/class)

### addClass

Adds one or more CSS classes to `Element.classList`.

- **Kind**: global function
- **Syntax**: `addClass(element, ...classNames)`
- **Returns**: `void`

| Param      | Type       | Description                    |
| ---------- | ---------- | ------------------------------ |
| element    | `Element`  | target element                 |
| classNames | `string[]` | one or more class names to add |

### hasClass

Checks if an element has a given CSS class.

- **Kind**: global function
- **Syntax**: `hasClass(element, className)`
- **Returns**: `boolean` - the query result

| Param     | Type      | Description              |
| --------- | --------- | ------------------------ |
| element   | `Element` | target element           |
| className | `string`  | the `className` to check |

### removeClass

Removes one or more CSS classes from `Element.classList`.

- **Kind**: global function
- **Syntax**: `removeClass(element, ...classNames)`
- **Returns**: `void`

| Param      | Type       | Description                       |
| ---------- | ---------- | --------------------------------- |
| element    | `Element`  | target element                    |
| classNames | `string[]` | one or more class names to remove |

### toggleClass

Toggles a CSS class on `Element.classList`.

- **Kind**: global function
- **Syntax**: `toggleClass(element, className, force)`
- **Returns**: `boolean` - the resulting class state

| Param     | Type                     | Description                                                    |
| --------- | ------------------------ | -------------------------------------------------------------- |
| element   | `Element`                | target element                                                 |
| className | `string`                 | class name to toggle                                           |
| force     | `boolean` \| `undefined` | when set, adds the class for `true` and removes it for `false` |

## Event (src/event)

### on

Adds an event listener to an `EventTarget` object.

- **Kind**: global function
- **Syntax**: `on(element, eventName, listener, options)`
- **Returns**: `void`

| Param     | Type                                                  | Description            |
| --------- | ----------------------------------------------------- | ---------------------- |
| element   | `EventTarget`                                         | target element         |
| eventName | `string`                                              | the event name         |
| listener  | `EventListener`                                       | the event listener     |
| options   | `AddEventListenerOptions` \| `boolean` \| `undefined` | event listener options |

### off

Removes an event listener from an `EventTarget` object.

- **Kind**: global function
- **Syntax**: `off(element, eventName, listener, options)`
- **Returns**: `void`

| Param     | Type                                                  | Description            |
| --------- | ----------------------------------------------------- | ---------------------- |
| element   | `EventTarget`                                         | target element         |
| eventName | `string`                                              | the event name         |
| listener  | `EventListener`                                       | the event listener     |
| options   | `AddEventListenerOptions` \| `boolean` \| `undefined` | event listener options |

### one

Adds an event listener to an `EventTarget` object and removes it once the callback is called.

- **Kind**: global function
- **Syntax**: `one(element, eventName, listener, options)`
- **Returns**: `void`

| Param     | Type                                                  | Description            |
| --------- | ----------------------------------------------------- | ---------------------- |
| element   | `EventTarget`                                         | target element         |
| eventName | `string`                                              | the event name         |
| listener  | `EventListener`                                       | the event listener     |
| options   | `AddEventListenerOptions` \| `boolean` \| `undefined` | event listener options |

## get (src/get)

### getBoundingClientRect

Returns the bounding client rect of a target `Element`.

- **Kind**: global function
- **Syntax**: `getBoundingClientRect(element, includeScale)`
- **Returns**: `object` containing `{ width, height, top, right, bottom, left, x, y}` properties as numbers
- **See**: https://github.com/floating-ui/floating-ui

| Param        | Type                     | Description                                    |
| ------------ | ------------------------ | ---------------------------------------------- |
| element      | `Element`                | the target element                             |
| includeScale | `boolean` \| `undefined` | when _true_, the target scale is also computed |

### getDocument

Returns the `document` or the `#document` element.

- **Kind**: global function
- **Syntax**: `getDocument(node)`
- **Returns**: `Document`
- **See**: https://github.com/floating-ui/floating-ui

| Param | Type                             | Description                   |
| ----- | -------------------------------- | ----------------------------- |
| node  | `Node` \| `Document` \| `Window` | the reference element or node |

### getDocumentBody

Returns the `document.body` or the `<body>` element.

- **Kind**: global function
- **Syntax**: `getDocumentBody(node)`
- **Returns**: `HTMLElement`
- **See**: https://github.com/floating-ui/floating-ui

| Param | Type                             | Description        |
| ----- | -------------------------------- | ------------------ |
| node  | `Node` \| `Document` \| `Window` | the reference node |

### getDocumentElement

Returns the `document.documentElement` or the `<HTML>` element.

- **Kind**: global function
- **Syntax**: `getDocumentElement(node)`
- **Returns**: `HTMLElement`
- **See**: https://github.com/floating-ui/floating-ui

| Param | Type                             | Description        |
| ----- | -------------------------------- | ------------------ |
| node  | `Node` \| `Document` \| `Window` | the reference node |

### getDocumentHead

Returns the `document.head` or the `<head>` element.

- **Kind**: global function
- **Syntax**: `getDocumentHead(node)`
- **Returns**: `HTMLElement`
- **See**: https://github.com/floating-ui/floating-ui

| Param | Type                             | Description        |
| ----- | -------------------------------- | ------------------ |
| node  | `Node` \| `Document` \| `Window` | the reference node |

### getElementAnimationDelay

Utility to get the computed `animationDelay` from Element in milliseconds.

- **Kind**: global function
- **Syntax**: `getElementAnimationDelay(element)`
- **Returns**: `number` - the delay value in milliseconds

| Param   | Type          | Description        |
| ------- | ------------- | ------------------ |
| element | `HTMLElement` | the target element |

### getElementAnimationDuration

Utility to get the computed `animationDuration` from `Element` in milliseconds.

- **Kind**: global function
- **Syntax**: `getElementAnimationDuration(element)`
- **Returns**: `number` - the duration value in milliseconds

| Param   | Type          | Description        |
| ------- | ------------- | ------------------ |
| element | `HTMLElement` | the target element |

### getElementTransitionDelay

Utility to get the computed `transitionDelay` from Element in milliseconds.

- **Kind**: global function
- **Syntax**: `getElementTransitionDelay(element)`
- **Returns**: `number` - the delay value in milliseconds

| Param   | Type          | Description        |
| ------- | ------------- | ------------------ |
| element | `HTMLElement` | the target element |

### getElementTransitionDuration

Utility to get the computed `transitionDuration` from Element in milliseconds.

- **Kind**: global function
- **Syntax**: `getElementTransitionDuration(element)`
- **Returns**: `number` - the duration value in milliseconds

| Param   | Type          | Description        |
| ------- | ------------- | ------------------ |
| element | `HTMLElement` | the target element |

### getElementStyle

Shortcut for `window.getComputedStyle(element).propertyName` static method. The utility also works with prefixed properties like `"-webkit-transition"` and CSS variables like `--bs-transition` via `CSSStyleDeclaration.getPropertyValue()`. If `element` parameter is not an `Element`, `getComputedStyle` throws a `ReferenceError`.

- **Kind**: global function
- **Syntax**: `getElementStyle(element, property)`
- **Returns**: `string` - the property value

| Param    | Type      | Description        |
| -------- | --------- | ------------------ |
| element  | `Element` | the target element |
| property | `string`  | the property name  |

### getNodeName

Returns the lowercase `nodeName` of a given node, or `#document` when the value is not a `Node`.

- **Kind**: global function
- **Syntax**: `getNodeName(node)`
- **Returns**: `string` - the node name

| Param | Type               | Description     |
| ----- | ------------------ | --------------- |
| node  | `Node` \| `Window` | the target node |

### getNodeScroll

Returns an `{x, y}` object with the target `Element` / `Node` scroll position.

- **Kind**: global function
- **Syntax**: `getNodeScroll(element)`
- **Returns**: `{x: number, y: number}` - the `{x,y}` values of the element scroll position
- **See**: https://github.com/floating-ui/floating-ui

| Param   | Type                      | Description                  |
| ------- | ------------------------- | ---------------------------- |
| element | `HTMLElement` \| `Window` | the target element or window |

### getOffsetParent

Returns the `offsetParent` for a given target.

- **Kind**: global function
- **Syntax**: `getOffsetParent(element)`
- **Returns**: `Element` \| `Window` \| `null` - the offset parent node
- **See**: https://github.com/floating-ui/floating-ui

| Param   | Type      | Description        |
| ------- | --------- | ------------------ |
| element | `Element` | the target element |

### getParentNode

Returns the `parentNode` also going through `ShadowRoot`.

- **Kind**: global function
- **Syntax**: `getParentNode(element)`
- **Returns**: `Node` - the parent `Node`
- **See**: https://github.com/floating-ui/floating-ui

| Param   | Type   | Description        |
| ------- | ------ | ------------------ |
| element | `Node` | the target element |

### getRectRelativeToOffsetParent

Returns the rect relative to a given offset parent and its scroll position.

- **Kind**: global function
- **Syntax**: `getRectRelativeToOffsetParent(element, offsetParent, scroll)`
- **Returns**: the `{x, y, width, height}` object representing the size and position of the target element
- **See**: https://github.com/floating-ui/floating-ui

| Param        | Type                     | Description                                       |
| ------------ | ------------------------ | ------------------------------------------------- |
| element      | `HTMLElement`            | the target element                                |
| offsetParent | `HTMLElement`            | the `offsetParent` element                        |
| scroll       | `{x: number, y: number}` | the scroll position of the `offsetParent` element |

### getScrollParent

Returns the nearest scrollable ancestor of a target element. The `<html>` element is returned when no scrollable ancestor exists.

- **Kind**: global function
- **Syntax**: `getScrollParent(node)`
- **Returns**: `Element` \| `null` - the nearest scrollable ancestor, or `null` when no node is given

| Param | Type                | Description        |
| ----- | ------------------- | ------------------ |
| node  | `Element` \| `null` | the target element |

### getScrollbarWidth

Returns the width of the browser scrollbar in pixels. The value is measured once and cached for subsequent calls.

- **Kind**: global function
- **Syntax**: `getScrollbarWidth()`
- **Returns**: `number` - the scrollbar width

### getUID

Returns a unique identifier for popover, tooltip, scrollspy.

- **Kind**: global function
- **Syntax**: `getUID(element, key)`
- **Returns**: `number` a unique number associated with the target element and the designated identified key
- **See**: https://github.com/thednp/bootstrap.native/blob/master/src/components/scrollspy-native.js

| Param   | Type                    | Description                 |
| ------- | ----------------------- | --------------------------- |
| element | `HTMLElement`           | the target element          |
| key     | `string` \| `undefined` | the optional identifier key |

### getWindow

Returns the `Window` object of a target node.

- **Kind**: global function
- **Syntax**: `getWindow(node)`
- **Returns**: `Window` - the `Window` object
- **See**: https://github.com/floating-ui/floating-ui

| Param | Type               | Description |
| ----- | ------------------ | ----------- |
| node  | `Node` \| `Window` | target node |

### isArray

Shortcut for the `Array.isArray()` static method.

- **Kind**: global function
- **Syntax**: `isArray(obj)`
- **Returns**: `boolean` - the query result

| Param | Type      | Description                |
| ----- | --------- | -------------------------- |
| obj   | `unknown` | array-like iterable object |

### isCanvas

Checks if an element is an `HTMLCanvasElement` or `<canvas>`.

- **Kind**: global function
- **Syntax**: `isCanvas(element)`
- **Returns**: `boolean` - the query result

| Param   | Type      | Description    |
| ------- | --------- | -------------- |
| element | `unknown` | target element |

### isCustomElement

Checks if an object is a `CustomElement`.

- **Kind**: global function
- **Syntax**: `isCustomElement(element)`
- **Returns**: `boolean` - the query result

| Param   | Type      | Description        |
| ------- | --------- | ------------------ |
| element | `unknown` | the target element |

### isDocument

Checks if an object is a `Document`.

- **Kind**: global function
- **Syntax**: `isDocument(element)`
- **Returns**: `boolean` - the query result

| Param   | Type      | Description        |
| ------- | --------- | ------------------ |
| element | `unknown` | the target element |

### isElement

Checks if an object is an `Element`.

- **Kind**: global function
- **Syntax**: `isElement(element)`
- **Returns**: `boolean` - the query result

| Param   | Type      | Description        |
| ------- | --------- | ------------------ |
| element | `unknown` | the target element |

### isElementInScrollRange

Utility to determine if an `Element` is partially visible in viewport.

- **Kind**: global function
- **Syntax**: `isElementInScrollRange(element)`
- **Returns**: `boolean` - the query result

| Param   | Type                     | Description    |
| ------- | ------------------------ | -------------- |
| element | `Element` \| `undefined` | target element |

### isElementInViewport

Utility to determine if an `Element` is fully visible in the viewport.

- **Kind**: global function
- **Syntax**: `isElementInViewport(element)`
- **Returns**: `boolean` - the query result

| Param   | Type                     | Description    |
| ------- | ------------------------ | -------------- |
| element | `Element` \| `undefined` | target element |

### isElementsArray

Checks if an object is an `Array` in which all items are `Element`.

- **Kind**: global function
- **Syntax**: `isElementsArray(object)`
- **Returns**: `boolean` - the query result

| Param  | Type      | Description       |
| ------ | --------- | ----------------- |
| object | `unknown` | the target object |

### isFocusable

Checks if an element can receive keyboard focus. Disabled elements and elements with a negative `tabindex` are not focusable.

- **Kind**: global function
- **Syntax**: `isFocusable(element)`
- **Returns**: `boolean` - the query result

| Param   | Type                | Description        |
| ------- | ------------------- | ------------------ |
| element | `Element` \| `null` | the target element |

### isFunction

Checks if an object is a `Function`.

- **Kind**: global function
- **Syntax**: `isFunction(object)`
- **Returns**: `boolean` - the query result

| Param  | Type      | Description       |
| ------ | --------- | ----------------- |
| object | `unknown` | the target object |

### isHTMLCollection

Checks if an object is an `HTMLCollection`.

- **Kind**: global function
- **Syntax**: `isHTMLCollection(object)`
- **Returns**: `boolean` - the query result

| Param  | Type      | Description       |
| ------ | --------- | ----------------- |
| object | `unknown` | the target object |

### isHTMLElement

Checks if an element is an `HTMLElement`.

- **Kind**: global function
- **Syntax**: `isHTMLElement(element)`
- **Returns**: `boolean` - the query result

| Param   | Type      | Description       |
| ------- | --------- | ----------------- |
| element | `unknown` | the target object |

### isHTMLImageElement

Checks if a target element is an `<img>`.

- **Kind**: global function
- **Syntax**: `isHTMLImageElement(element)`
- **Returns**: `boolean` - the query result

| Param   | Type      | Description        |
| ------- | --------- | ------------------ |
| element | `unknown` | the target element |

### isJSON

Checks if a string is a valid `JSON` string.

- **Kind**: global function
- **Syntax**: `isJSON(str)`
- **Returns**: `boolean` - the query result

| Param | Type                    | Description       |
| ----- | ----------------------- | ----------------- |
| str   | `string` \| `undefined` | the target string |

### isMap

Checks if an element is a `Map`.

- **Kind**: global function
- **Syntax**: `isMap(element)`
- **Returns**: `boolean` - the query result

| Param   | Type      | Description       |
| ------- | --------- | ----------------- |
| element | `unknown` | the target object |

### isMedia

Checks if an element is an `<svg>` (or any type of SVG element), `<img>`, `<video>` or `<canvas>`.

_Tooltip_ / _Popover_ works different with media elements.

- **Kind**: global function
- **Syntax**: `isMedia(element)`
- **Returns**: `boolean` - the query result

| Param   | Type      | Description        |
| ------- | --------- | ------------------ |
| element | `unknown` | the target element |

### isNode

Checks if an object is a `Node`.

- **Kind**: global function
- **Syntax**: `isNode(node)`
- **Returns**: `boolean` - the query result

| Param | Type      | Description       |
| ----- | --------- | ----------------- |
| node  | `unknown` | the target object |

### isNodeList

Checks if an object is a `NodeList`.

- **Kind**: global function
- **Syntax**: `isNodeList(object)`
- **Returns**: `boolean` - the query result

| Param  | Type      | Description       |
| ------ | --------- | ----------------- |
| object | `unknown` | the target object |

### isNumber

Shortcut for `typeof SOMETHING === "number"`.

- **Kind**: global function
- **Syntax**: `isNumber(num)`
- **Returns**: `boolean` - the query result

| Param | Type      | Description     |
| ----- | --------- | --------------- |
| num   | `unknown` | the input value |

### isObject

Checks if a value is an `Object`.

- **Kind**: global function
- **Syntax**: `isObject(obj)`
- **Returns**: `boolean` - the query result

| Param | Type      | Description     |
| ----- | --------- | --------------- |
| obj   | `unknown` | the input value |

### isRTL

Checks if a page is Right To Left Language. When an optional `Node` parameter is provided, the utility looks at the `dir` attribute of the `<html>` element in that node's document.

- **Kind**: global function
- **Syntax**: `isRTL(node)`
- **Returns**: `boolean` - the query result

| Param | Type   | Description              |
| ----- | ------ | ------------------------ |
| node  | `Node` | an optional node element |

### isScaledElement

Checks if a target `Element` is affected by scale.

- **Kind**: global function
- **Syntax**: `isScaledElement(element)`
- **Returns**: `boolean` - the query result

| Param   | Type                     | Description    |
| ------- | ------------------------ | -------------- |
| element | `Element` \| `undefined` | target element |

### isShadowRoot

Checks if target is a `ShadowRoot`.

- **Kind**: global function
- **Syntax**: `isShadowRoot(node)`
- **Returns**: `boolean` - the query result

| Param | Type      | Description    |
| ----- | --------- | -------------- |
| node  | `unknown` | target element |

### isString

Shortcut for `typeof SOMETHING === "string"`.

- **Kind**: global function
- **Syntax**: `isString(str)`
- **Returns**: `boolean` - the query result

| Param | Type      | Description     |
| ----- | --------- | --------------- |
| str   | `unknown` | the input value |

### isSVGElement

Checks if an element is an `<svg>` or any other SVG element, an equivalent to `SOMETHING instanceof SVGElement`.

- **Kind**: global function
- **Syntax**: `isSVGElement(element)`
- **Returns**: `boolean` - the query result

| Param   | Type      | Description        |
| ------- | --------- | ------------------ |
| element | `unknown` | the target element |

### isTableElement

Checks if a target element is a `<table>`, `<td>` or `<th>`. This specific check is important for determining the `offsetParent` of a given element.

- **Kind**: global function
- **Syntax**: `isTableElement(element)`
- **Returns**: `boolean` - the query result

| Param   | Type      | Description        |
| ------- | --------- | ------------------ |
| element | `unknown` | the target element |

### isVisible

Checks if an element is rendered in the document. An element is considered visible when it is connected, does not have the `hidden` attribute and its computed `display`, `visibility` and `opacity` allow rendering.

- **Kind**: global function
- **Syntax**: `isVisible(element)`
- **Returns**: `boolean` - the query result

| Param   | Type                | Description        |
| ------- | ------------------- | ------------------ |
| element | `Element` \| `null` | the target element |

### isWeakMap

Checks if an element is a `WeakMap`.

- **Kind**: global function
- **Syntax**: `isWeakMap(element)`
- **Returns**: `boolean` - the query result

| Param   | Type      | Description       |
| ------- | --------- | ----------------- |
| element | `unknown` | the target object |

### isWindow

Checks if a target object is `Window`.

- **Kind**: global function
- **Syntax**: `isWindow(object)`
- **Returns**: `boolean` - the query result

| Param  | Type      | Description       |
| ------ | --------- | ----------------- |
| object | `unknown` | the target object |

## Miscellaneous (src/misc)

### ArrayFrom

Shortcut for `Array.from()` static method. The utility should also work with any typed arrays like Float64Array or Int32Array.

- **Kind**: global function
- **Syntax**: `ArrayFrom(arr)`
- **Returns**: `T[]`

| Param | Type                            | Description                |
| ----- | ------------------------------- | -------------------------- |
| arr   | `ArrayLike<T>` \| `Iterable<T>` | array-like iterable object |

### camelCase

Transforms a string to camel case.

- **Kind**: global function
- **Syntax**: `camelCase(input)`
- **Returns**: `string` - the camel case string

| Param | Type     | Description   |
| ----- | -------- | ------------- |
| input | `string` | source string |

### capitalize

Capitalizes the first character of a string.

- **Kind**: global function
- **Syntax**: `capitalize(input)`
- **Returns**: `string` - the capitalized string

| Param | Type     | Description   |
| ----- | -------- | ------------- |
| input | `string` | source string |

### createCustomEvent

Returns a namespaced `CustomEvent` specific to each component.

- **Kind**: global function
- **Syntax**: `createCustomEvent(eventType, config)`
- **Returns**: `CustomEvent` - the new namespaced event

| Param     | Type     | Description                          |
| --------- | -------- | ------------------------------------ |
| eventType | `string` | the custom event name                |
| config    | `object` | additional specific event properties |

### createElement

Shortcut for `document.createElement` method which allows you to create a new `HTMLElement` for a given `tagName` or based on an object with specific non-readonly attributes with string values: `id`, `className`, `textContent`, `style`, etc. If no compatible parameter value is provided, it returns `undefined`.

- **Kind**: global function
- **Syntax**: `createElement(param)`
- **Returns**: `Element` \| `undefined` \| `undefined`

| Param | Type                               | Description                                     |
| ----- | ---------------------------------- | ----------------------------------------------- |
| param | `string` \| `Partial<HTMLElement>` | `tagName` or an object with specific attributes |

### createElementNS

Shortcut for `document.createElementNS` method which allows you to create a new `Element` for a given `tagName` or based on an object with specific non-readonly attributes with string values: `id`, `className`, `textContent`, `style`, etc. Note: some elements resulted from this function call may not be compatible with some attributes.

- **Kind**: global function
- **Syntax**: `createElementNS(ns, param)`
- **Returns**: `Element` \| `undefined`

| Param | Type                           | Description                                                  |
| ----- | ------------------------------ | ------------------------------------------------------------ |
| ns    | `string`                       | `namespaceURI` to associate with the newly created `Element` |
| param | `string` \| `Partial<Element>` | `tagName` or an object with specific attributes              |

As a quick example create a new `<svg>` element you can do one of the following:

- specify only the namespace and tagname:

```js
const mySVGElement = createElementNS("http://www.w3.org/2000/svg", "svg");
```

- provide an object with specific attributes, but the `tagName` attribute is **required**:

```js
const mySVGElement = createElementNS("http://www.w3.org/2000/svg", {
  tagName: "SVG", // REQUIRED
  xmlns: "http://www.w3.org/2000/svg",
  className: "menu-icon",
});
```

### Data

A store for web component instances.

- **Kind**: global constant
- **See**: https://github.com/thednp/bootstrap.native/blob/master/src/components/base-component.js

#### Data.set

Sets web components data.

- **Kind**: static method of [`Data`](#Data)
- **Syntax**: `Data.set(element, component, instance)`
- **Returns**: `void`

| Param     | Type      | Description                          |
| --------- | --------- | ------------------------------------ |
| element   | `Element` | target element                       |
| component | `string`  | the component's name or a unique key |
| instance  | `T`       | the component instance               |

#### Data.getAllFor

Returns all instances for specified component or a unique key.

- **Kind**: static method of [`Data`](#Data)
- **Syntax**: `Data.getAllFor(component)`
- **Returns**: `Map<Element, T>` \| `null` - all the component instances

| Param     | Type     | Description                          |
| --------- | -------- | ------------------------------------ |
| component | `string` | the component's name or a unique key |

#### Data.get

Returns the instance associated with a target element.

- **Kind**: static method of [`Data`](#Data)
- **Syntax**: `Data.get(element, component)`
- **Returns**: `T` \| `null` - the component instance

| Param     | Type      | Description                          |
| --------- | --------- | ------------------------------------ |
| element   | `Element` | target element                       |
| component | `string`  | the component's name or a unique key |

#### Data.remove

Removes web components data.

- **Kind**: static method of [`Data`](#Data)
- **Syntax**: `Data.remove(element, component)`
- **Returns**: `void`

| Param     | Type      | Description                          |
| --------- | --------- | ------------------------------------ |
| element   | `Element` | target element                       |
| component | `string`  | the component's name or a unique key |

### debounce

Returns a debounced version of a function that delays invoking it until after `wait` milliseconds have elapsed since the last call.

- **Kind**: global function
- **Syntax**: `debounce(fn, wait, immediate)`
- **Returns**: `((...args: A) => void) & { cancel: () => void }` - the debounced function

| Param     | Type       | Description                                           |
| --------- | ---------- | ----------------------------------------------------- |
| fn        | `Function` | the function to debounce                              |
| wait      | `number`   | the delay in milliseconds                             |
| immediate | `boolean`  | when `true`, invokes the function on the leading edge |

### dispatchEvent

Shortcut for the `Element.dispatchEvent(Event)` method.

- **Kind**: global function
- **Syntax**: `dispatchEvent(element, event)`
- **Returns**: `boolean` - the query result

| Param   | Type          | Description        |
| ------- | ------------- | ------------------ |
| element | `EventTarget` | the target object  |
| event   | `Event`       | the `Event` object |

### distinct

JavaScript `Array` distinct.

- **Kind**: global function
- **Syntax**: `distinct(value, index, arr)`
- **See**: https://codeburst.io/javascript-array-distinct-5edc93501dc4

| Param | Type     | Description                 |
| ----- | -------- | --------------------------- |
| value | `any`    | array item value            |
| index | `number` | array item index            |
| arr   | `any`    | a clone of the target array |

### emulateAnimationEnd

Utility to make sure callbacks are consistently called when animation ends. If the event isn't triggered for any reason, a fallback mechanism triggers it after the `animationDuration` + `animationDelay` period has expired.

- **Kind**: global function
- **Syntax**: `emulateAnimationEnd(element, handler)`
- **Returns**: `void`

| Param   | Type            | Description                                               |
| ------- | --------------- | --------------------------------------------------------- |
| element | `HTMLElement`   | the target element                                        |
| handler | `EventListener` | is your regular `(event) => void` event listener callback |

### emulateTransitionEnd

Utility to make sure callbacks are consistently called when transition ends. If the event isn't triggered for any reason, a fallback mechanism triggers it after the `transitionDuration` + `transitionDelay` period has expired.

- **Kind**: global function
- **Syntax**: `emulateTransitionEnd(element, handler)`
- **Returns**: `void`

| Param   | Type            | Description                                               |
| ------- | --------------- | --------------------------------------------------------- |
| element | `HTMLElement`   | the target element                                        |
| handler | `EventListener` | is your regular `(event) => void` event listener callback |

### Float32ArrayFrom

Shortcut for `Float32Array.from()` static method.

- **Kind**: global function
- **Syntax**: `Float32ArrayFrom(arr)`
- **Returns**: `Float32Array`

| Param | Type                                      | Description                |
| ----- | ----------------------------------------- | -------------------------- |
| arr   | `ArrayLike<number>` \| `Iterable<number>` | array-like iterable object |

### Float64ArrayFrom

Shortcut for `Float64Array.from()` static method.

- **Kind**: global function
- **Syntax**: `Float64ArrayFrom(arr)`
- **Returns**: `Float64Array`

| Param | Type                                      | Description                |
| ----- | ----------------------------------------- | -------------------------- |
| arr   | `ArrayLike<number>` \| `Iterable<number>` | array-like iterable object |

### focus

Shortcut for `HTMLOrSVGElement.focus()` method.

- **Kind**: global function
- **Syntax**: `focus(element, options)`
- **Returns**: `void`

| Param   | Type                          | Description                                                        |
| ------- | ----------------------------- | ------------------------------------------------------------------ |
| element | `HTMLElement` \| `SVGElement` | target element                                                     |
| options | `FocusOptions`                | allows to pass additional options such as `preventScroll: boolean` |

### addFocusTrap

Adds a focus trap to the target element.

- **Kind**: global function
- **Syntax**: `addFocusTrap(target)`
- **Returns**: `void`

| Param  | Type      | Description        |
| ------ | --------- | ------------------ |
| target | `Element` | the target element |

### handleKeyboardNavigation

Keyboard event handler that keeps focus inside the bound element by cycling between its first and last focusable elements when `Tab` or `Shift+Tab` is pressed.

- **Kind**: global function
- **Syntax**: `handleKeyboardNavigation(event)`
- **Returns**: `void`

| Param | Type            | Description        |
| ----- | --------------- | ------------------ |
| event | `KeyboardEvent` | the keyboard event |

### hasFocusTrap

Checks if a given element has a focus trap.

- **Kind**: global function
- **Syntax**: `hasFocusTrap(target)`
- **Returns**: `boolean` - the query result

| Param  | Type      | Description        |
| ------ | --------- | ------------------ |
| target | `Element` | the target element |

### removeFocusTrap

Removes the focus trap from the target element.

- **Kind**: global function
- **Syntax**: `removeFocusTrap(target)`
- **Returns**: `void`

| Param  | Type      | Description        |
| ------ | --------- | ------------------ |
| target | `Element` | the target element |

### toggleFocusTrap

Toggles the focus trap for the target element.

- **Kind**: global function
- **Syntax**: `toggleFocusTrap(target)`
- **Returns**: `void`

| Param  | Type      | Description        |
| ------ | --------- | ------------------ |
| target | `Element` | the target element |

### getInstance

An alias for `Data.get()` that returns the component instance stored for a target element.

- **Kind**: global function
- **Syntax**: `getInstance(target, component)`
- **Returns**: `T` \| `null` - the stored instance

| Param     | Type      | Description            |
| --------- | --------- | ---------------------- |
| target    | `Element` | the target element     |
| component | `string`  | the component name/key |

### kebabCase

Transforms a string to kebab case.

- **Kind**: global function
- **Syntax**: `kebabCase(input)`
- **Returns**: `string` - the kebab case string

| Param | Type     | Description   |
| ----- | -------- | ------------- |
| input | `string` | source string |

### noop

A generic function with an empty body.

- **Kind**: global function
- **Syntax**: `noop()`
- **Returns**: `void`

### normalizeOptions

Utility to normalize component options.

- **Kind**: global function
- **Syntax**: `normalizeOptions(element, defaultOps, inputOps, namespace)`
- **Returns**: `object` - the normalized component options
- **See**: https://github.com/thednp/bootstrap.native/blob/master/src/components/base-component.js

| Param      | Type                  | Description                           |
| ---------- | --------------------- | ------------------------------------- |
| element    | `HTMLElement`         | target element                        |
| defaultOps | `Record<string, any>` | the component's default options       |
| inputOps   | `Record<string, any>` | the component's instance options      |
| namespace  | `string`              | the component's namespace designation |

### normalizeValue

Normalizes a component option value into a `boolean`, `number`, `string`, function, or `null`.

- **Kind**: global function
- **Syntax**: `normalizeValue(value)`
- **Returns**: `boolean` \| `number` \| `string` \| `Fn` \| `null` - the normalized value

| Param | Type      | Description     |
| ----- | --------- | --------------- |
| value | `unknown` | the input value |

### ObjectAssign

Shortcut for `Object.assign()` static method.

- **Kind**: global function
- **Syntax**: `ObjectAssign(target, ...sources)`
- **Returns**: `object`

| Param   | Type       | Description                |
| ------- | ---------- | -------------------------- |
| target  | `object`   | the target object          |
| sources | `object[]` | one or more source objects |

Examples:

```js
// a single object source
ObjectAssign({ a: 1, b: 2 }, { c: 3 });
// => { a: 1, b: 2, c: 3 }

// multiple object sources
ObjectAssign({}, { a: 1, b: 2 }, { c: 3 });
// => { a: 1, b: 2, c: 3 }
```

### ObjectEntries

Shortcut for `Object.entries()` static method.

- **Kind**: global function
- **Syntax**: `ObjectEntries(obj)`
- **Returns**: `Array<[key, value]>`

| Param | Type     | Description     |
| ----- | -------- | --------------- |
| obj   | `object` | a target object |

### ObjectFromEntries

Shortcut for `Object.fromEntries()` static method.

- **Kind**: global function
- **Syntax**: `ObjectFromEntries(entries)`
- **Returns**: `Record<K, V>` - a new object created from the entries

| Param   | Type       | Description                        |
| ------- | ---------- | ---------------------------------- |
| entries | `[K, V][]` | the entries in `[key, value]` form |

### ObjectHasOwn

A shortcut to `Object.hasOwn()` static method to work with regular `Object` elements.

- **Kind**: global function
- **Syntax**: `ObjectHasOwn(obj, prop)`
- **Returns**: `boolean` - the query result

| Param | Type          | Description           |
| ----- | ------------- | --------------------- |
| obj   | `T`           | the target object     |
| prop  | `PropertyKey` | the property to check |

### ObjectKeys

Shortcut for `Object.keys()` static method.

- **Kind**: global function
- **Syntax**: `ObjectKeys(obj)`
- **Returns**: `Array<string>`

| Param | Type     | Description     |
| ----- | -------- | --------------- |
| obj   | `object` | a target object |

### ObjectValues

Shortcut for `Object.values()` static method.

- **Kind**: global function
- **Syntax**: `ObjectValues(obj)`
- **Returns**: `Array<any>`

| Param | Type     | Description     |
| ----- | -------- | --------------- |
| obj   | `object` | a target object |

### OriginalEvent

A custom event that carries the original event properties.

- **Kind**: global interface

| Property      | Type                          | Description                        |
| ------------- | ----------------------------- | ---------------------------------- |
| type          | `string`                      | the event type                     |
| relatedTarget | `EventTarget` & `HTMLElement` | the related target, when available |

### passiveHandler

A global namespace for most scroll event listeners, an object with `passive`: _true_ value.

- **Kind**: global constant

### reflow

Utility to force re-paint of an `HTMLElement` target.

- **Kind**: global function
- **Syntax**: `reflow(element)`
- **Returns**: `number` the target's `offsetHeight`

| Param   | Type          | Description    |
| ------- | ------------- | -------------- |
| element | `HTMLElement` | target element |

### setElementStyle

Shortcut for multiple uses of `HTMLElement.style.propertyName` method.

- **Kind**: global function
- **Syntax**: `setElementStyle(element, styles)`
- **Returns**: `void`

| Param   | Type                           | Description                          |
| ------- | ------------------------------ | ------------------------------------ |
| element | `HTMLElement`                  | target element                       |
| styles  | `Partial<CSSStyleDeclaration>` | An object with multiple style rules. |

Examples:

```js
// your usual CSS properties
setElementStyle(target, { margin: "1rem", display: "inline" });

// or special properties
setElementStyle(target, { "-webkit-transition": "all 0.5s ease", "--my-custom-color": "#053" });
```

### throttle

Returns a throttled version of a function that invokes it at most once per `wait` milliseconds. The first call is invoked immediately and the last call within the throttling window is invoked when the window ends.

- **Kind**: global function
- **Syntax**: `throttle(fn, wait)`
- **Returns**: `Function` - the throttled function

| Param | Type       | Description                                     |
| ----- | ---------- | ----------------------------------------------- |
| fn    | `Function` | the function to throttle                        |
| wait  | `number`   | the minimum delay in milliseconds between calls |

### Timer

An interface for one or more `TimerHandler`s per `Element`.

- **Kind**: global constant
- **See**: https://github.com/thednp/navbar.js/

#### Timer.set

Sets a new timeout timer for an element, or element -> key association.

- **Kind**: static method of [`Timer`](#Timer)
- **Syntax**: `Timer.set(element, callback, delay, key)`
- **Returns**: `void`

| Param    | Type                    | Description            |
| -------- | ----------------------- | ---------------------- |
| element  | `Element`               | target element         |
| callback | `TimerHandler`          | the timeout callback   |
| delay    | `number`                | the execution delay    |
| key      | `string` \| `undefined` | an optional unique key |

#### Timer.get

Returns the timer associated with the target.

- **Kind**: static method of [`Timer`](#Timer)
- **Syntax**: `Timer.get(element, key)`
- **Returns**: `number` \| `null` - the timer

| Param   | Type                    | Description                |
| ------- | ----------------------- | -------------------------- |
| element | `Element`               | target element or selector |
| key     | `string` \| `undefined` | an optional unique key     |

#### Timer.clear

Clears the element's timer.

- **Kind**: static method of [`Timer`](#Timer)
- **Syntax**: `Timer.clear(element, key)`
- **Returns**: `void`

| Param   | Type                    | Description                |
| ------- | ----------------------- | -------------------------- |
| element | `Element`               | target element or selector |
| key     | `string` \| `undefined` | an optional unique key     |

### toLowerCase

Shortcut for `String.toLowerCase()`.

- **Kind**: global function
- **Syntax**: `toLowerCase(source)`
- **Returns**: `string` - lowercase output string

| Param  | Type     | Description  |
| ------ | -------- | ------------ |
| source | `string` | input string |

### toUpperCase

Shortcut for `String.toUpperCase()`.

- **Kind**: global function
- **Syntax**: `toUpperCase(source)`
- **Returns**: `string` - uppercase output string

| Param  | Type     | Description  |
| ------ | -------- | ------------ |
| source | `string` | input string |

### version

The library version, taken from `package.json`.

- **Kind**: string constant
- **Value**: `"2.1.0"` at the time of writing

## selectors (src/selectors)

### closest

Shortcut for `HTMLElement.closest` method which also works with children of `ShadowRoot`. The order of the parameters is intentional since they're both required.

- **Kind**: global function
- **Syntax**: `closest(element, selector)`
- **Returns**: `T` \| `null`
- **See**: https://stackoverflow.com/q/54520554/803358

| Param    | Type      | Description             |
| -------- | --------- | ----------------------- |
| element  | `Element` | target Element to check |
| selector | `string`  | the selector string     |

### getCustomElements

Returns an `Array` of `Node` elements that are registered as `CustomElement`.

- **Kind**: global function
- **Syntax**: `getCustomElements(parent)`
- **Returns**: `Element[]`

| Param  | Type         | Description         |
| ------ | ------------ | ------------------- |
| parent | `ParentNode` | parent to look into |

### getElementById

Returns an `HTMLElement` that matches the id in the document. Within multiple `<iframe>` elements, a `context` parameter would decisively locate the correct element.

- **Kind**: global function
- **Syntax**: `getElementById(id, context)`
- **Returns**: `HTMLElement` \| `null`

| Param   | Type     | Description                            |
| ------- | -------- | -------------------------------------- |
| id      | `string` | the ID selector                        |
| context | `Node`   | an element in its document or document |

### getElementsByClassName

Shortcut for `Element.getElementsByClassName` method. Some `Node` elements like `ShadowRoot` do not support `getElementsByClassName`.

- **Kind**: global function
- **Syntax**: `getElementsByClassName(selector, parent)`
- **Returns**: `HTMLCollectionOf<T>`

| Param    | Type         | Description     |
| -------- | ------------ | --------------- |
| selector | `string`     | the class name  |
| parent   | `ParentNode` | optional parent |

### getElementsByTagName

Shortcut for `Element.getElementsByTagName` method. Some `Node` elements like `ShadowRoot` do not support `getElementsByTagName`.

- **Kind**: global function
- **Syntax**: `getElementsByTagName(selector, parent)`
- **Returns**: `HTMLCollectionOf<T>`

| Param    | Type         | Description     |
| -------- | ------------ | --------------- |
| selector | `string`     | the tag name    |
| parent   | `ParentNode` | optional parent |

### getFocusableElements

Returns the focusable elements inside a container. Elements with the `disabled` attribute or a truthy `aria-hidden` attribute are excluded.

- **Kind**: global function
- **Syntax**: `getFocusableElements(container)`
- **Returns**: `FocusableElement[]` - an array with the focusable elements

| Param     | Type      | Description           |
| --------- | --------- | --------------------- |
| container | `Element` | the container element |

### matches

Checks if an element matches a CSS selector.

- **Kind**: global function
- **Syntax**: `matches(target, selector)`
- **Returns**: `boolean` - the query result

| Param    | Type      | Description           |
| -------- | --------- | --------------------- |
| target   | `Element` | the target element    |
| selector | `string`  | the selector to match |

### querySelector

Returns the first `Element` that matches a selector, or the target element when one is provided.

- **Kind**: global function
- **Syntax**: `querySelector(selector, parent)`
- **Returns**: `Element` \| `null`

| Param    | Type                  | Description                          |
| -------- | --------------------- | ------------------------------------ |
| selector | `Element` \| `string` | the input selector or target element |
| parent   | `ParentNode`          | optional node to look into           |

### querySelectorAll

A shortcut for `(document|Element).querySelectorAll`.

- **Kind**: global function
- **Syntax**: `querySelectorAll(selector, parent)`
- **Returns**: `NodeListOf<T>`

| Param    | Type         | Description                |
| -------- | ------------ | -------------------------- |
| selector | `string`     | the input selector         |
| parent   | `ParentNode` | optional node to look into |
