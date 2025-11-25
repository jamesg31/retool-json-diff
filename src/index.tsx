import React from "react";
import { type FC } from "react";
import { Differ, Viewer, DiffResult } from "json-diff-kit";
import "json-diff-kit/dist/viewer.css";

import { Retool } from "@tryretool/custom-component-support";

export const JSONDiffViewer: FC = () => {
  const [before, _setBefore] = Retool.useStateObject({
    name: "before",
  });

  const [after, _setAfter] = Retool.useStateObject({
    name: "after",
  });

  const [hideUnchangedLines, _setHideUnchangedLines] = Retool.useStateBoolean({
    name: "hideUnchangedLines",
    initialValue: true,
  });

  const differ = new Differ({
    detectCircular: true,
    maxDepth: Infinity,
    showModifications: true,
  });

  const diff = differ.diff(before, after);

  return (
    <div>
      <Viewer
        diff={diff}
        indent={4}
        lineNumbers={true}
        highlightInlineDiff={true}
        hideUnchangedLines={hideUnchangedLines}
        inlineDiffOptions={{
          mode: "word",
          wordSeparator: " ",
        }}
      />
    </div>
  );
};
