---
title: Block visibility
description: Show a mooBuilder block to people who are logged in, to guests, or only to some roles or system cohorts.
---

# Block visibility

Every block has a **Visibility** tab, **Who can see this block**. It decides who sees the block on the site. The editor preview always shows every block, whatever its visibility.

| Setting | Who it covers |
|---|---|
| **Logged in users** | People with an account. |
| **Guests** | Visitors who are not logged in, and the guest user of Moodle. |
| **Only these roles** | When you choose any, only people who have one of these roles in any context see the block. A student or a teacher of any course matches. |
| **Only these cohorts** | When you choose any, only members of these system cohorts see the block. |

Leave the role and cohort lists empty to set no limit (**Leave empty to show the block to everyone.**). The lists offer the roles that can be assigned in some context and the system cohorts of the site; type in **Search roles** or **Search cohorts** to filter them.

A block is shown only when all its settings agree. For example, a block with **Logged in users** on, **Guests** off and the role Teacher chosen is shown only to logged in people who are teachers somewhere on the site.

<!-- screenshot: visibility-tab.png, the Visibility tab of a block with Logged in users on, Guests off and one role chosen -->
::: info Screenshot pending
The Visibility tab with one role chosen.
:::

## Good to know

- The visibility is applied each time a page is displayed, never when the design is saved. A change of a user's roles or cohorts takes effect on the next page they open.
- If a role or cohort you chose is deleted later, it matches nobody. The editor shows it as **Deleted, matches nobody** so you can remove it.
- The [maintenance page](/docs/zones#maintenance-page) is rendered once, as a visitor without a session sees it. Blocks hidden from guests, or limited to roles or cohorts, never show there.
- When a design moves to another site with [import](/docs/import-export), roles travel by their short name and cohorts by their id number. The ones the other site does not have are removed from the blocks and listed.
- Visibility hides a block, it does not protect content. To restrict a whole page, use the access setting of a [static page](/docs/static-pages).
