import { DocsContainer, type DocsContainerProps } from "@storybook/addon-docs/blocks";
import * as React from "react";
import { frame } from "./frame";
import { applyToolbar, readLook, useLook } from "./look";

export function Container({ children, ...props }: React.PropsWithChildren<DocsContainerProps>) {
  React.useInsertionEffect(() => {
    // A theme that is only tried on stays while the page around it renders again.
    if (document.documentElement.dataset.theme !== "studio") applyToolbar();
  });
  React.useEffect(() => {
    const { channel } = props.context;
    // The toolbar's own listener is older than this one, so it has the new values by now.
    channel.on("globalsUpdated", applyToolbar);
    return () => channel.off("globalsUpdated", applyToolbar);
  }, [props.context]);

  const name = useLook();
  // biome-ignore lint/correctness/useExhaustiveDependencies: the colours are read from the page when its look changes.
  const theme = React.useMemo(() => {
    const look = readLook();
    return frame(look, { appContentBg: look.page, appBorderRadius: 0, inputBorderRadius: 6 });
  }, [name]);
  return (
    <DocsContainer {...props} theme={theme}>
      {children}
    </DocsContainer>
  );
}
