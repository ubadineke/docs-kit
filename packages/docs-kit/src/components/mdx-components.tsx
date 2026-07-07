import type { MDXComponents } from 'mdx/types';
import type { ReactNode } from 'react';
import { Callout } from './mdx/Callout';
import { Card } from './mdx/Card';
import { CardGroup, AccordionGroup } from './mdx/Groups';
import { Tabs, Tab } from './mdx/Tabs';
import { Accordion } from './mdx/Accordion';
import { Steps, Step } from './mdx/Steps';
import { ParamField, ResponseField } from './mdx/Field';
import { CodeFigure, CodeGroup } from './mdx/CodeBlock';

// Mintlify-compatible callout aliases → our single Callout, so migrated content needs no rewrites.
const Note = ({ children }: { children: ReactNode }) => <Callout type="info">{children}</Callout>;
const Info = ({ children }: { children: ReactNode }) => <Callout type="info">{children}</Callout>;
const Tip = ({ children }: { children: ReactNode }) => <Callout type="success">{children}</Callout>;
const Check = ({ children }: { children: ReactNode }) => <Callout type="success">{children}</Callout>;
const Warning = ({ children }: { children: ReactNode }) => <Callout type="warning">{children}</Callout>;

// The component map handed to compileMDX. Authoring components are available in every .mdx file;
// `figure` is remapped so rehype-pretty-code code blocks get chrome + a copy button.
export const mdxComponents: MDXComponents = {
  Callout,
  Note,
  Info,
  Tip,
  Check,
  Warning,
  Card,
  CardGroup,
  Tabs,
  Tab,
  Accordion,
  AccordionGroup,
  Steps,
  Step,
  ParamField,
  ResponseField,
  CodeGroup,
  // rehype-pretty-code wraps each code block in <figure data-rehype-pretty-code-figure>.
  figure: (props: Record<string, unknown>) => {
    if ('data-rehype-pretty-code-figure' in props) return <CodeFigure {...props} />;
    return <figure {...props} />;
  },
};
