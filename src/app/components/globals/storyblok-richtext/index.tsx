"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Media } from "@/app/components/globals/media";
import { storyblokLoader } from "@/libs/storyblok/storyblokLoader";
import { extractNodeText, slugifyHeading } from "@/utils/toc";
import Image from "next/image";
import React, { type JSX } from "react";

interface Props {
  blok: any;
  className?: string;
}

// Math-symbol paragraphs (outside tables) get a display-formula treatment.
const isFormulaText = (text: string): boolean =>
  text.length < 300 && (/[≈÷⌈]/.test(text) || (/×/.test(text) && /=/.test(text)));

// Rendering is synchronous, so a depth counter is enough to know
// whether the current node sits inside a table.
let tableDepth = 0;

const renderNode = (node: any, index: number): React.ReactNode => {
  switch (node.type) {
    case "paragraph":
      if (tableDepth === 0 && isFormulaText(extractNodeText(node))) {
        return (
          <div className="formula" key={index}>
            {node.content?.map(renderNode)}
          </div>
        );
      }
      return <p key={index}>{node.content?.map(renderNode)}</p>;

    case "heading":
      const Tag = `h${node.attrs.level}` as keyof JSX.IntrinsicElements;
      const headingId = slugifyHeading(extractNodeText(node));
      return (
        <Tag key={index} id={headingId || undefined}>
          {node.content?.map(renderNode)}
        </Tag>
      );

    case "bullet_list":
      return <ul key={index}>{node.content?.map(renderNode)}</ul>;

    case "ordered_list":
      return <ol key={index}>{node.content?.map(renderNode)}</ol>;

    case "list_item":
      return <li key={index}>{node.content?.map(renderNode)}</li>;

    case "hard_break":
      return <br key={index} />;

    case "code_block":
      return <pre key={index}>{node.content?.map(renderNode)}</pre>;

    case "text":
      let text = node.text;
      if (node.marks) {
        node.marks.forEach((mark: any) => {
          switch (mark.type) {
            case "bold":
              text = <strong key={index}>{text}</strong>;
              break;
            case "italic":
              text = <em key={index}>{text}</em>;
              break;
            case "underline":
              text = <u key={index}>{text}</u>;
              break;
            case "link":
              text = (
                <a
                  key={index}
                  href={mark.attrs.href}
                  target={mark.attrs.target || "_self"}
                  rel="noopener noreferrer"
                >
                  {text}
                </a>
              );
              break;
          }
        });
      }
      return text;

    case "image":
      return (
        <Image
          loader={storyblokLoader}
          key={index}
          src={node.attrs.src}
          alt={node.attrs.alt || ""}
          width={node.attrs.width}
          height={node.attrs.height}
        />
      );

    case "table": {
      const children = node.content || [];
      // Bare rows must be wrapped in <tbody> — browsers insert one themselves,
      // which makes the server HTML mismatch the DOM and fail hydration.
      const hasSections = children.some(
        (child: any) => child.type === "tableBody" || child.type === "tableHead"
      );
      tableDepth++;
      const rows = hasSections ? (
        children.map(renderNode)
      ) : (
        <tbody>{children.map(renderNode)}</tbody>
      );
      tableDepth--;
      return (
        <div key={index} className="table-wrapper">
          <table>{rows}</table>
        </div>
      );
    }

    case "tableHeader":
      return <th key={index}>{node.content?.map(renderNode)}</th>;

    case "tableBody":
      return <tbody key={index}>{node.content?.map(renderNode)}</tbody>;

    case "tableRow":
      return <tr key={index}>{node.content?.map(renderNode)}</tr>;

    case "tableCell":
      return <td key={index}>{node.content?.map(renderNode)}</td>;

    case "tableHeaderCell":
      return <th key={index}>{node.content?.map(renderNode)}</th>;

    case "blok":
      const unWrappedBlok = node.attrs.body?.[0];
      if (!unWrappedBlok) return null;

      switch (unWrappedBlok.component) {
        case "inline-media":
          return (
            <div className="inline-media" key={index}>
              <Media
                blok={unWrappedBlok}
                className=""
                fit="cover"
                naturalAspect
              />
              <p className="label-s">{unWrappedBlok.caption}</p>
            </div>
          );
      }

    default:
      return null;
  }
};

const SafeRichTextRenderer: React.FC<Props> = ({ blok }) => {
  // if (!blok?.blok) return null;
  if (!blok) return null;

  return (
    <>
      {typeof blok === "string"
        ? blok
        : blok.content.map((node: any, index: number) =>
            renderNode(node, index),
          )}
    </>
  );
};

export default SafeRichTextRenderer;
