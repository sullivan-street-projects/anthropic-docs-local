---
title: "Vision API"
source_url: "https://platform.claude.com/docs/en/build-with-claude/vision"
source_type: "web-extracted"
fetched_at: "2026-12-22T00:00:00Z"
category: "api"
---

# Vision

Claude's vision capabilities allow it to understand and analyze images, enabling multimodal interactions across a wide range of use cases including document analysis, chart interpretation, image description, and visual reasoning.

This guide describes how to send images to Claude, the limits and costs that apply, and where to find guidance for [coordinate-based workflows](https://platform.claude.com/docs/en/build-with-claude/vision-coordinates).

## How to Use Vision

- **claude.ai**: Upload or drag-and-drop images directly into the chat interface.
- **Playground** in the Claude Console: Add images directly to any **User** message block.
- **API**: Include image content blocks in the `messages` array.

On the API, provide images to Claude as `image` content blocks using one of three source types:

1. A base64-encoded image embedded in the request body
2. A URL reference to an image hosted online
3. A `file_id` returned by the Files API (upload once, reference many times)

> On Claude Models on Google Cloud (Google managed) and Amazon Bedrock, only base64-encoded sources are available.

> Just as placing long documents before your query improves results in text prompts, Claude works best when images come before text. Images placed after text or interpolated with text still perform well, but if your use case allows it, prefer an image-then-text structure.

## Supported Formats

| Format | MIME Type    |
| :----- | :----------- |
| JPEG   | `image/jpeg` |
| PNG    | `image/png`  |
| GIF    | `image/gif`  |
| WebP   | `image/webp` |

Animations are unsupported, and only the first frame is used.

## Image Sources

Claude supports three source types for images in the API.

### Base64 Encoded

Embed the image data directly in the request:

```python
import anthropic
import base64

client = anthropic.Anthropic()

with open("image.jpg", "rb") as f:
    image_data = base64.standard_b64encode(f.read()).decode("utf-8")

message = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=1024,
    messages=[
        {
            "role": "user",
            "content": [
                {
                    "type": "image",
                    "source": {
                        "type": "base64",
                        "media_type": "image/jpeg",
                        "data": image_data,
                    },
                },
                {
                    "type": "text",
                    "text": "Describe this image in detail."
                }
            ],
        }
    ],
)
print(message.content[0].text)
```

```typescript
import Anthropic from "@anthropic-ai/sdk";
import * as fs from "fs";

const client = new Anthropic();

const imageData = fs.readFileSync("image.jpg").toString("base64");

const message = await client.messages.create({
  model: "claude-opus-5-6",
  max_tokens: 1024,
  messages: [
    {
      role: "user",
      content: [
        {
          type: "image",
          source: {
            type: "base64",
            media_type: "image/jpeg",
            data: imageData,
          },
        },
        {
          type: "text",
          text: "Describe this image in detail.",
        },
      ],
    },
  ],
});
console.log(message.content[0].text);
```

```json
{
  "type": "image",
  "source": {
    "type": "base64",
    "media_type": "image/jpeg",
    "data": "<base64-encoded-data>"
  }
}
```

### URL Reference

Provide a publicly accessible URL. Anthropic fetches the image server-side:

```json
{
  "type": "image",
  "source": {
    "type": "url",
    "url": "https://example.com/image.jpg"
  }
}
```

```python
message = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=1024,
    messages=[
        {
            "role": "user",
            "content": [
                {
                    "type": "image",
                    "source": {
                        "type": "url",
                        "url": "https://upload.wikimedia.org/wikipedia/commons/a/a7/Camponotus_flavomarginatus_ant.jpg",
                    },
                },
                {
                    "type": "text",
                    "text": "What type of insect is this?"
                }
            ],
        }
    ],
)
```

### Files API

Reference an image previously uploaded via the Files API:

```json
{
  "type": "image",
  "source": {
    "type": "file",
    "file_id": "file_abc123"
  }
}
```

In multi-turn conversations and agentic workflows, each request resends the full conversation history. If images are base64-encoded, the full image bytes are included in the payload on every turn. Uploading images to the Files API and referencing them by `file_id` keeps request payloads small regardless of how many images accumulate in the conversation history.

## Image Limits

### Request Limits

The maximum number of images per message or request is:

- 20 per message on claude.ai.
- 100 per request on the API, for models with a 200k-token context window.
- 600 per request on the API, for all other models.

The maximum dimensions per image are 8000x8000 px.

If a single API request contains more than 20 images, a stricter per-image dimension limit applies to every image in that request. All `image` blocks count toward this threshold, including images from earlier conversation turns that you resend and images nested inside `tool_result` content (for example, screenshots returned to the computer use tool). On Claude Models on Google Cloud (Google managed) and Amazon Bedrock, document blocks such as PDFs also count. Images exceeding the stricter limit are rejected with an `invalid_request_error` whose message references "many-image requests" and states the current limit in pixels. To stay under the limit on all platforms, either resize each image so that neither dimension exceeds 3,000 px, or keep the request to 20 or fewer image and document blocks.

The maximum size per image is:

- 10 MB (base64-encoded) on the Claude API and Claude Models on Google Cloud (Google managed).
- 5 MB (base64-encoded) on Amazon Bedrock.
- 10 MB on claude.ai.

> Although the API supports up to 600 images per request, request size limits can be reached first (the limit is 128 MB on the first-party Claude API; other platforms have their own limits). For many images, consider uploading with the Files API and referencing by `file_id` to keep request payloads small. Even with the Files API, requests with many large images can fail before reaching the 600-image count; reduce image dimensions or file sizes (downsample) before uploading.

## Resolution and Token Cost

Claude views images in patches instead of pixels. Each patch is a 28x28-pixel block, referred to as a visual token. An image costs `ceil(width / 28) x ceil(height / 28)` visual tokens.

Each model has a maximum native image resolution, expressed as a long-edge limit and a visual-token limit. Images larger than either limit are downscaled before processing, scaled to the largest size that fits the tier's limits while preserving aspect ratio (see "How Claude resizes and pads images" in the Coordinates and bounding boxes guide). The exception is screenshots and zoom images returned to the computer use and browser use toolsets: the API rejects a `tool_result` image that exceeds the model's limits with a validation error instead of downscaling it, so resize those in your application first. To have any other oversized image rejected with an error instead of downscaled, set the image block's `transformations` field (see "Oversized image error" in the coordinates guide).

| Resolution Tier | Models                      | Max Long Edge | Max Visual Tokens |
| :-------------- | :-------------------------- | :------------ | :---------------- |
| High-resolution | Claude 4.7 and later models | 2576 px       | 4784              |
| Standard        | All other models            | 1568 px       | 1568              |

High-resolution support is automatic on the listed models and requires no beta header or client-side opt-in.

The following table shows the visual-token cost for several image sizes on each tier:

| Image Size             | Standard tier: downsized to | Standard tokens | High-res tier: downsized to | High-res tokens |
| :--------------------- | :-------------------------- | :-------------- | :-------------------------- | :-------------- |
| 200x200 px (0.04 MP)   | Not resized                 | 64              | Not resized                 | 64              |
| 1000x1000 px (1 MP)    | Not resized                 | 1296            | Not resized                 | 1296            |
| 1092x1092 px (1.19 MP) | Not resized                 | 1521            | Not resized                 | 1521            |
| 1920x1080 px (2.07 MP) | 1456x819 px                 | 1560            | Not resized                 | 2691            |
| 2000x1500 px (3 MP)    | 1269x952 px                 | 1564            | Not resized                 | 3888            |
| 3840x2160 px (8.29 MP) | 1456x819 px                 | 1560            | 2576x1449 px                | 4784            |

To estimate cost, multiply the token count by the model's per-token price. Example from the live page: at Claude Haiku 4.5's $1 per million input tokens (standard tier), the 1000x1000 image costs about $1.30 per thousand images; at Claude Opus 5.6's $4 per million (high-resolution tier), the same image costs about $5.18 per thousand and the 4K image about $19.14 per thousand.

High-resolution images can use up to roughly three times more visual tokens than the same image on a standard-tier model. If you don't need the additional fidelity (computer use, screenshot understanding, dense documents), downsample images before sending to control token costs. To minimize latency and simplify coordinate-based workflows, prefer resizing images before uploading them.

## Multiple Images

Send multiple images in a single request by including multiple image content blocks:

```python
message = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=1024,
    messages=[
        {
            "role": "user",
            "content": [
                {"type": "text", "text": "Image 1:"},
                {
                    "type": "image",
                    "source": {"type": "base64", "media_type": "image/png", "data": image1_data},
                },
                {"type": "text", "text": "Image 2:"},
                {
                    "type": "image",
                    "source": {"type": "base64", "media_type": "image/png", "data": image2_data},
                },
                {
                    "type": "text",
                    "text": "How are these images different?"
                }
            ],
        }
    ],
)
```

In a multi-turn conversation, add new images in later `user` turns the same way. Claude has access to every image from earlier turns, so follow-up questions work without including the earlier images again.

## Coordinates and Bounding Boxes

For bounding boxes, points, and pixel coordinates, see [Coordinates and bounding boxes](https://platform.claude.com/docs/en/build-with-claude/vision-coordinates). Claude returns absolute pixel coordinates relative to the image it sees after resizing; that guide covers how Claude resizes and pads images and how to pre-resize or rescale so coordinates line up with your original image.

## Best Practices

- **Place images before text** in the content array for best results.
- **Use clear, high-quality images** -- blurry, pixelated, or very low-resolution images degrade performance.
- **Ensure text in images is legible** at the resolution you provide.
- **Label multiple images** when sending several: "Image 1:", "Image 2:", etc., to help Claude reference them.
- **Pre-resize images** to control token costs and avoid unexpected quality changes.
- **Use specific prompts** -- ask targeted questions about the image rather than open-ended "describe this image" when possible.
- **Compress wisely** -- lossy formats like JPEG or WebP can reduce latency but can introduce artifacts, especially across multiple compression passes; heavy compression can make text difficult to read. Inspect the actual images sent to the API.
- **Reject instead of resize** -- to have an oversized image rejected with an error rather than silently resized (important for coordinate workflows), mark the image block with `"oversized_image": "error"` (see the coordinates guide).

## Limitations

- **People identification**: Claude cannot identify (name) people in images. It can describe physical attributes but will not match faces to identities.
- **Spatial reasoning**: Claude's coordinate and localization outputs are approximate. Follow the guidance in [Coordinates and bounding boxes](https://platform.claude.com/docs/en/build-with-claude/vision-coordinates) and verify outputs before relying on them.
- **Counting**: Provides approximate counts of objects in an image but might not always be precisely accurate, especially with large numbers of small objects.
- **AI-generated images**: Cannot reliably detect whether an image is AI-generated or synthetic. Do not rely on it to detect fake or synthetic images.
- **Accuracy on low-quality images**: May hallucinate or make mistakes on low-quality, rotated, or very small (under 200 px) images, or blurry or heavily compressed ones.
- **Inappropriate content**: Will not process images that violate the Acceptable Use Policy.
- **Healthcare**: Not a substitute for professional medical image interpretation or diagnosis. Although Claude can analyze general medical images, it is not designed to interpret complex diagnostic scans such as CTs or MRIs.
- **Image generation**: Claude cannot generate, edit, create, or modify images. It is an image understanding model only.

## Turn Off Images and PDFs by URL

An organization admin can turn off **Allow images and PDFs by URL** on the [Capabilities](https://platform.claude.com/settings/capabilities) page of the Claude Console. The setting is on by default, and a change can take up to an hour to apply. With the setting off:

- A Messages API request that includes an image or PDF with a `url` source fails with the error code `organization_media_urls_disabled`.
- In a message batch, each such request gets an `errored` result.
- In a Claude Managed Agents session, the agent continues without any image or PDF that has a `url` source, including one sent before the setting was turned off. The agent doesn't get a dropped file back when the setting is turned on again, so send it again in a new message.

Base64-encoded and `file_id` sources keep working. The setting is available only on the Claude API, Claude Platform on AWS, and Claude Models on Google Cloud (Anthropic managed). The **Capabilities** page has separate settings for web search, web fetch, and the MCP connector.

## FAQ

| Question                              | Answer                                                                                                                        |
| :------------------------------------ | :---------------------------------------------------------------------------------------------------------------------------- |
| What file types are supported?        | JPEG, PNG, GIF, WebP                                                                                                          |
| Can Claude read images from URLs?     | Yes, via `"source": {"type": "url", "url": "..."}`. An organization admin can turn off images by URL                         |
| What are the size limits?             | API: 10 MB per image (5 MB on Bedrock). claude.ai: 10 MB per image                                                            |
| How many images can I send?           | API: up to 600 per request (100 for 200k-token context models). claude.ai: up to 20 per turn                                  |
| Does Claude receive image metadata?   | No. EXIF data and other metadata are stripped and not processed                                                               |
| Can Claude generate images?           | No. Claude can only analyze and describe existing images                                                                      |
| Can Claude read text in images (OCR)? | Yes. Claude can extract and interpret text from images, including handwritten text, though accuracy varies with image quality |
| Can I delete images I've uploaded?    | No (see API and data retention for how long images are kept); images uploaded via the Files API can be deleted there          |
| Is uploaded data used for training?   | Anthropic does not use uploaded images to train models                                                                        |

Vision (images) is available on every model. Messages API: Claude API, Claude Platform on AWS, Claude Models on Google Cloud (Anthropic managed), and Microsoft Foundry; Amazon Bedrock (both endpoints) with base64 sources only, 5 MB per image, and a lower total request size; Claude Models on Google Cloud (Google managed) with base64 sources only and a lower request size limit. Managed Agents: Claude API, Claude Platform on AWS, Claude Models on Google Cloud (Anthropic managed), and Amazon Bedrock (base64 sources only).
