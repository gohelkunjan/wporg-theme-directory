/**
 * WordPress dependencies
 */
import { getContext, getElement, store } from '@wordpress/interactivity';

store( 'wporg/themes/meta-list', {
	actions: {
		toggle( event ) {
			event.stopPropagation();
			const context = getContext();
			context.isOpen = ! context.isOpen;
		},
		close() {
			const context = getContext();
			context.isOpen = false;
		},
		handleKeydown( event ) {
			if ( 'Escape' === event.key ) {
				const context = getContext();
				context.isOpen = false;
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
