import React from "react";

const EventTableViewer = ({
  eventType,
  requestId,
}: {
  eventType: string;
  requestId: string;
}) => {
  return <div>{eventType}</div>;
};

export default EventTableViewer;
