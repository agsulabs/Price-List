export const buildContextMenu = (
    actions: { label: string; onClick: () => void; danger?: boolean }[],
    onClose: () => void
) =>
    actions.map((a) => ({
        ...a,
        onClick: () => {
            a.onClick();
            onClose();
        },
    }));
