import * as R from 'react/jsx-dev-runtime';
import { translate } from './jsx-runtime.js';

export const Fragment = R.Fragment;
export const jsxDEV = (type, props, key, isStatic, source, self) => R.jsxDEV(type, translate(type, props), key, isStatic, source, self);
