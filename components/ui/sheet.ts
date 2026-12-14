import { SheetActions } from './sheet-actions';
import { SheetBody } from './sheet-body';
import { SheetHeader } from './sheet-header';
import { SheetRoot } from './sheet-root';

export const Sheet = Object.assign(SheetRoot, {
    Header: SheetHeader,
    Body: SheetBody,
    Actions: SheetActions,
});
