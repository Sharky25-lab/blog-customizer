import { RefObject, useEffect } from 'react';

type UseOutsideClickParams = {
	isOpen: boolean;
	ref: RefObject<HTMLElement>;
	onOutsideClick: () => void;
};

export const useOutsideClick = ({
	isOpen,
	ref,
	onOutsideClick,
}: UseOutsideClickParams) => {
	useEffect(() => {
		if (!isOpen) {
			return;
		}

		const handleClick = (event: MouseEvent) => {
			const { target } = event;
			if (target instanceof Node && !ref.current?.contains(target)) {
				onOutsideClick();
			}
		};

		window.addEventListener('mousedown', handleClick);

		return () => {
			window.removeEventListener('mousedown', handleClick);
		};
	}, [isOpen, ref, onOutsideClick]);
};
