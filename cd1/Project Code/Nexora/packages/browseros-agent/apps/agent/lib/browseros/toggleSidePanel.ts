/**
 * @public
 */
export async function openSidePanel(
  tabId: number,
): Promise<{ opened: boolean }> {
  // @ts-expect-error browserosIsOpen is a Nexora-specific API
  const isAlreadyOpen = await chrome.sidePanel.browserosIsOpen({ tabId });
  if (isAlreadyOpen) {
    return { opened: true };
  }
  // @ts-expect-error browserosToggle is a Nexora-specific API
  return await chrome.sidePanel.browserosToggle({ tabId });
}

/**
 * @public
 */
export async function toggleSidePanel(
  tabId: number,
): Promise<{ opened: boolean }> {
  // @ts-expect-error browserosToggle is a Nexora-specific API
  return await chrome.sidePanel.browserosToggle({ tabId });
}
