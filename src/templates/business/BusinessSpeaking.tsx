import { Box } from "@chakra-ui/react";
import { SpeakingEntries } from "../../components/Speaking";
import BusinessSectionHeading from "./BusinessSectionHeading";

export default function BusinessSpeaking() {
  return (
    <Box
      as="section"
      id="speaking"
      className="business-casebook-section"
      data-presentation="business-speaking"
      data-testid="speaking-section"
    >
      <BusinessSectionHeading sectionId="speaking" />
      <Box mt={{ base: 7, md: 10 }}>
        <SpeakingEntries />
      </Box>
    </Box>
  );
}
