/**
 * WordPress dependencies
 */
import { getContext, getElement, store } from '@wordpress/interactivity';

function closePopover() {
	const context = getContext();
	const { ref } = getElement();
	const languages = ref?.closest( '.languages' );
	const popover = languages?.querySelector( '.popover' );
	const trigger = languages?.querySelector( '.popover-trigger' );
	const activeElement = popover?.ownerDocument.activeElement;
	const restoreFocus = context.isOpen && popover?.contains( activeElement );

	context.isOpen = false;
	if ( restoreFocus ) {
		trigger?.focus();
	}
}

store( 'wporg/themes/meta-list', {
	actions: {
		toggle( event ) {
			event.stopPropagation();
			const context = getContext();
			context.isOpen = ! context.isOpen;
		},
		close() {
			closePopover();
		},
		handleKeydown( event ) {
			if ( 'Escape' === event.key ) {
				closePopover();
			}
		},
		handleOutsideClick( event ) {
			const context = getContext();
			if ( ! context.isOpen ) {
				return;
			}
			const { ref } = getElement();
			if ( ref && ! ref.contains( event.target ) ) {
				context.isOpen = false;
			}
		},
	},
} );
