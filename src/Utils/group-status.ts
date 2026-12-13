import type { WAMessage, WAMessageContent } from '../Types'
import { type BinaryNode, getBinaryNodeChild, isJidGroup } from '../WABinary'

/** True when the proto carries a group status post wrapper */
export const hasGroupStatusWrapper = (message: WAMessageContent | null | undefined) =>
	!!message?.groupStatusMessageV2?.message || !!message?.groupStatusMessage?.message

/**
 * True when the stanza itself marks a group status: a `<status>` stanza from a group
 * or `<meta is_group_status="true">`.
 */
export const isGroupStatusStanza = (node: BinaryNode) => {
	if (!isJidGroup(node.attrs.from)) {
		return false
	}

	return node.tag === 'status' || getBinaryNodeChild(node, 'meta')?.attrs.is_group_status === 'true'
}

/** True for a group status post, or for an addon that arrived flagged as a group status */
export const isGroupStatusMessage = (msg: Pick<WAMessage, 'isGroupStatus' | 'message'>) =>
	msg.isGroupStatus === true || hasGroupStatusWrapper(msg.message)
