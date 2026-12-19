---
title: Contact form block
description: The contact form block of mooBuilder, a form that sends what a visitor writes by email to an address set in the block, with protections against spam.
---

# Contact form

A contact form block sends what a visitor writes (their name, email address, an optional subject and a message) by email, in plain text, to the address set in the block.

## Variants

### Centered (the default)

The heading above the form.

![A contact form block in the variant Centered](/images/block-contactform-centered.png)

### Split with details

The heading, an email address and a phone number beside the form.

![A contact form block in the variant Split with details](/images/block-contactform-split.png)

## Settings

The help at the top of the **Content** tab says: *Shows nothing on the site until the address that receives the messages is set. Messages are sent only from a published design, by a visitor who may see the block.*

| Setting | What it does |
|---|---|
| **Variant** | **Centered** or **Split with details**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. |
| **Title** | The heading of the block. Left empty, it is not shown. |
| **Introduction** | A short text under the title. |
| **Level of the title** | **Heading 2**, or **Heading 3** for a block that sits under another heading of the page. See [the shared heading](/blocks/variants#the-shared-heading). |
| **Address that receives the messages (never shown on the page)** | The email address that receives the messages. It is never printed in the page. Until it is set, the block shows nothing on the site. |
| **Ask for a subject** | Asks for a subject. On by default in **Centered**. Only in **Centered**. |
| **Ask for a subject** | Asks for a subject. Off by default in **Split with details**, as in the design. Only in **Split with details**. |
| **Ask to accept the privacy policy** | Asks the visitor to tick a box that accepts the privacy policy before sending. On by default. |
| **Address of the privacy policy (empty: the policies of the site)** | Where the box of the privacy policy links to. Left empty, it links to the policies of the site (the **Policies** plugin, or the site policy of Moodle). |
| **Text of the button** | The text of the button that sends the form. |
| **Message once a message is sent** | What the block says once a message is sent. |
| **Email address to show** | An email address to show beside the form. It is only shown: it is not the address that receives the messages. Only in **Split with details**. |
| **Phone number to show** | A phone number to show beside the form. Only in **Split with details**. |

## Where messages go

The email goes out with the email settings of Moodle, from its no-reply address, with the address of the visitor as the address to reply to. The form only names the block: the server reads the address that receives the messages from the published design. So a form in a draft, a deleted block, a block the visitor may not see, or a zone on a page the visitor cannot reach (the footer zone while the site forces the login, since the login page prints the footer of Boost) sends nothing.

## Protection against spam

- **reCAPTCHA**, for visitors without an account and the guest user, when the site has set up its two keys (**Site administration > Login > Login settings**). Without the keys, the other checks apply and nothing fails. Logged in users never see it.
- A hidden field that only robots fill in, a minimum time between showing the form and sending it, and the session key of the visitor.
- Three limits:

| Limit | Messages |
|---|---|
| Per session | 5 an hour |
| Per IP address | 20 an hour. Not lower, since a whole school can reach the internet through one address. |
| Per form, from everybody | 100 an hour, so that an attack from many addresses cannot fill the mailbox of the block. |

Whatever stops a message, the visitor sees the same error, except the limit of the form: the form then says that it cannot take more messages right now, and the administrators of the site get a notification, **A contact form block has reached its limit of messages**, at most once an hour for each form. They can choose how to receive it in their notification preferences. It is never sent to the address of the block.

## Zones

The **Front page**, **Login page**, **Dashboard**, **Footer** and **Course** zones, and static pages. **Add block** does not offer it in the **Header**, **Error page** or the **Maintenance page**.

## Notes

- It works without JavaScript: the form posts to the theme, which comes back to the block with a message that it was sent, or with the fields to fix.
- mooBuilder stores nothing about the visitor: no table and no log of the messages. See [Privacy](/privacy).
