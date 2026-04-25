'use client';
import { cn } from '@/lib/utils';
import React, { useRef } from 'react';

type DottedSurfaceProps = Omit<React.ComponentProps<'div'>, 'ref'>;

export function DottedSurface({ className, ...props }: DottedSurfaceProps) {
	const containerRef = useRef<HTMLDivElement>(null);

	return (
		<div
			ref={containerRef}
			className={cn('pointer-events-none absolute inset-0 -z-5 overflow-hidden', className)}
			{...props}
		/>
	);
}
