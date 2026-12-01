import { createClient } from 'contentful';

const space =
  import.meta.env.PUBLIC_CONTENTFUL_SPACE_ID ||
  import.meta.env.VITE_CONTENTFUL_SPACE_ID ||
  '';

const accessToken =
  import.meta.env.PUBLIC_CONTENTFUL_ACCESS_TOKEN ||
  import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN ||
  '';

export const hasContentfulConfig = Boolean(space && accessToken);

export const contentfulClient = hasContentfulConfig
  ? createClient({
      space,
      accessToken,
    })
  : null;
