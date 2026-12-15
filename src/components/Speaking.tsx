import { Box, Heading, Link, SimpleGrid, Text } from "@chakra-ui/react";
import SectionShell from "./shared/SectionShell";
import { sectionContent } from "../data/sectionContent";
import { speaking } from "../data/speaking";

export default function Speaking() {
  const copy = sectionContent.speaking;
  return (
    <SectionShell
      id="speaking"
      eyebrow={copy.eyebrow}
      title={copy.title}
      intro={copy.description}
    >
      <SpeakingEntries />
    </SectionShell>
  );
}

export function SpeakingEntries() {
  return (
    <SimpleGrid columns={{ base: 1, md: 2 }} gap={5}>
      {speaking.map(({ id, title, description, presentationPath }) => (
        <Box
          key={id}
          as="article"
          bg="var(--surface-900)"
          borderWidth="1px"
          borderColor="var(--line-700)"
          borderRadius="lg"
          p={{ base: 5, md: 7 }}
        >
          <Heading as="h3" fontSize="xl" color="var(--text-100)">
            {title}
          </Heading>
          <Text color="var(--text-300)" mt={3}>
            {description}
          </Text>
          {presentationPath && (
            <Link
              href={`${import.meta.env.BASE_URL}${presentationPath}`}
              display="inline-block"
              color="var(--accent-300)"
              fontWeight="semibold"
              textDecoration="underline"
              mt={5}
            >
              View presentation <span aria-hidden="true">↗</span>
            </Link>
          )}
        </Box>
      ))}
    </SimpleGrid>
  );
}
