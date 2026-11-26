/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var swapPairs = function (head) {
  let updatedHead = null;
  let p1 = head;
  let p2 = head?.next;

  while (p1 && p2) {
    const temp = p2.next;
    p2.next = p1;
    p1.next = temp;

    if (!updatedHead) updatedHead = p2;
    if (temp?.next) p1.next = temp.next;
    // console.log({ temp, p1, p2 });
    p1 = temp;
    p2 = temp?.next;
  }

  return updatedHead ?? head;
};