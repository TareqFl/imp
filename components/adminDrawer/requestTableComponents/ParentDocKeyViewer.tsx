import { RecieveRequestedText, TDocKeyView } from "@/const";
import React from "react";
import TextTableViewer from "./TextTableViewer";
import NoteTableViewer from "./NoteTableViewer";
import EventTableViewer from "./EventTableViewer";
import AssignedTableViewer from "./AssignedTableViewer";
import AllDocViewer from "./AllDocViewer";

const ParentDocKeyViewer = ({
  docKeyView,
  viewedTableDoc,
}: {
  docKeyView: TDocKeyView;
  viewedTableDoc: RecieveRequestedText;
}) => {
  const { assignedTo, id, text, theme, note } = viewedTableDoc;

  let componentToRender;
  if (docKeyView === "AssignedToView") {
    componentToRender = <AssignedTableViewer assignedTo={assignedTo} />;
  } else if (docKeyView === "EventTypeView") {
    componentToRender = <EventTableViewer eventType={theme} />;
  } else if (docKeyView === "NoteView") {
    componentToRender = <NoteTableViewer note={note} />;
  } else if (docKeyView === "TextView") {
    componentToRender = <TextTableViewer text={text} />;
  } else {
    componentToRender = <AllDocViewer viewedTableDoc={viewedTableDoc} />;
  }

  return <React.Fragment>{componentToRender}</React.Fragment>;
};

export default ParentDocKeyViewer;
