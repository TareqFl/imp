import { RecieveRequestedText, TDocKeyView } from "@/const";
import React from "react";
import TextTableViewer from "./TextTableViewer";
import NoteTableViewer from "./NoteTableViewer";
import EventTableViewer from "./EventTableViewer";
import AssignedTableViewer from "./AssignedTableViewer";
import AllDocViewer from "./AllDocViewer";
import { useAppSelector } from "@/redux/hooks";
import EditorTableView from "./EditorTableView";
import CardTableViewer from "./CardTableViewer";

const ParentDocKeyViewer = () => {
  const { viewedTableDoc, docKeyView } = useAppSelector(
    (state) => state.rowHandler
  );
  const { assignedTo, id, text, theme, note, editor, soundCardsSelected } =
    viewedTableDoc;

  let componentToRender;

  switch (docKeyView) {
    case "AssignedToView":
      componentToRender = (
        <AssignedTableViewer assignedTo={assignedTo} requestId={id} />
      );
      break;
    case "EventTypeView":
      componentToRender = <EventTableViewer eventType={theme} requestId={id} />;
      break;
    case "NoteView":
      componentToRender = (
        <NoteTableViewer originalText={note} requestId={id} />
      );
      break;
    case "TextView":
      componentToRender = (
        <TextTableViewer originalText={text} requestId={id} />
      );
      break;

    case "Editor View":
      componentToRender = <EditorTableView editor={editor} requestId={id} />;
      break;

    case "AllDocViewer":
      componentToRender = <AllDocViewer viewedTableDoc={viewedTableDoc} />;
      break;

    case "Card View":
      componentToRender = (
        <CardTableViewer soundCardsSelected={soundCardsSelected} id={id} />
      );
    default:
      break;
  }

  return <React.Fragment>{componentToRender}</React.Fragment>;
};

export default ParentDocKeyViewer;
