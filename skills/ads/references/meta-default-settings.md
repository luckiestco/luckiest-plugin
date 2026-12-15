# Meta Default Settings: What to Check

**Checked December 11, 2026.** Meta now ships features switched on, so audit every new default the week it appears. Recheck Meta's help pages before acting, and record each account's actual settings. A default left on is not a failure in itself. Not knowing it is on is.

**Before changing anything:** snapshot a baseline per campaign (landing-page views, sessions, purchases, AOV, CTR) so you can see what the change did. Make edits off-peak: Meta says editing an ad can [restart learning or send it back to review](https://www.facebook.com/business/help/2169779963333459). Log every setting change with its date against any running test (see `luckiest-ab-testing`). Settings changes on a live account need the user's approval.

## 1. Product browsing (personalized destinations)

"Add product browsing" is an [Advantage+ creative enhancement](https://www.facebook.com/business/help/297506218282224) that can send a tap to a product page inside Facebook or Instagram, with product details and suggestions, before your website. It also appears under Destination, [Personalized destinations](https://www.facebook.com/business/help/1842103166667481), whose features "may be turned on by default."

Meta's notice to advertisers, [reproduced by PPC Land](https://ppc.land/meta-will-turn-on-product-browsing-in-existing-ads-on-october-28/), said it would add product browsing to existing ads from **October 28, 2026** unless the business opted out before that date. Meta has no public page on the switch itself.

- **Check each ad in both places:** Advantage+ creative (including Advanced preview, where some enhancements only show) and Personalized destinations. For many ads, use [bulk edit of Advantage+ creative enhancements](https://www.facebook.com/business/help/691986150075749). Selected ads must share a format. Practitioners report that bulk edit turns product browsing off across a selection.
- **Recheck duplicated and new ads.** Practitioners report that a duplicated ad comes back with product browsing on, even after an opt-out. On a new ad, use **Review defaults** next to Advanced preview to [see every default-on feature](https://www.facebook.com/business/help/4321026574777213).
- **Decide per ad.** Turn it off where your landing page does the selling (lead gen, single-offer pages, ads under a landing-page test). Leave it on where blended catalog revenue is the goal, then judge it on purchases. CTR rises because the first tap is cheap, so it is the wrong measure.
- **Audit the catalog** it pulls from in Commerce Manager (prices, images, titles, out-of-stock items, product sets), because that catalog is now the storefront.
- **No API control is confirmed.** The [Ad Creative Features Spec](https://developers.facebook.com/docs/marketing-api/reference/ad-creative-features-spec/) lists no product browsing field as of this check, so ads launched by a tool need checking in Ads Manager. `WEBSITE_AND_SHOP_OPT_OUT` is a different setting: since v26.0 it opts eligible **Shops ads** out of the `WEBSITE_AND_SHOP` destination ([v26.0 changelog](https://developers.facebook.com/documentation/ads-commerce/marketing-api/marketing-api-changelog/version26.0)).

## 2. Promo codes from your website

Meta can find promotions on your website and ads and [show them on eligible ads](https://www.facebook.com/business/help/1467642254076258), on some placements before the tap. You can't turn promotions off for one ad. Turn off **Detected offers** in Commerce Manager, and unsync Shopify discounts separately. Meta doesn't say whether Detected offers starts on. Practitioners report it does, so check it on every catalog.

## 3. Product showcase on API-built ads

From Marketing API v27.0, Meta [may turn on Product showcase](https://developers.facebook.com/documentation/ads-commerce/marketing-api/advantage-catalog-ads/product-extensions) (`product_extensions`) for new ads whose creative doesn't set it, when it matches a product set in your catalog. Opt out with `degrees_of_freedom_spec.creative_features_spec.product_extensions.enroll_status = OPT_OUT`. The default isn't in the creation response, so read the creative back later to see it.

## 4. Threads placements

Advantage+ placements [include Threads feed by default](https://www.facebook.com/business/help/655859553779869), and manual placements preselect it. Check placement breakdowns, and exclude Threads where it doesn't convert or brand safety rules require it.

---

*Sources: Meta Business Help Center and Marketing API docs as linked, read December 11, 2026 by the upstream author. The October 28 date comes from Meta's advertiser notice as reported by PPC Land. Duplicate and bulk-edit behavior is reported by practitioners.*
