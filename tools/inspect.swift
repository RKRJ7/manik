import Foundation
import AVFoundation
import AppKit
let asset = AVURLAsset(url: URL(fileURLWithPath: CommandLine.arguments[1]))
let duration = CMTimeGetSeconds(asset.duration)
print("duration: \(duration)")
let gen = AVAssetImageGenerator(asset:asset)
gen.appliesPreferredTrackTransform = true
gen.maximumSize = CGSize(width:400,height:225)
gen.requestedTimeToleranceBefore = .zero
gen.requestedTimeToleranceAfter = .zero
let count = Int(ceil(duration/2))
let sheet = NSImage(size:NSSize(width:1600,height:CGFloat((count+3)/4)*255))
sheet.lockFocus()
NSColor.black.setFill(); NSRect(x:0,y:0,width:1600,height:CGFloat((count+3)/4)*255).fill()
for i in 0..<count {
 let sec = Double(i)*2
 if let cg = try? gen.copyCGImage(at:CMTime(seconds:sec,preferredTimescale:600),actualTime:nil) {
  let image=NSImage(cgImage:cg,size:.zero)
  let x=CGFloat(i%4)*400;let y=CGFloat((count+3)/4-1-i/4)*255
  image.draw(in:NSRect(x:x,y:y+30,width:400,height:225))
  ("\(sec)s" as NSString).draw(at:NSPoint(x:x+10,y:y+6),withAttributes:[.foregroundColor:NSColor.white,.font:NSFont.systemFont(ofSize:18)])
  if i == 0 { let b=NSBitmapImageRep(cgImage:cg); try! b.representation(using:.jpeg,properties:[.compressionFactor:0.9])!.write(to:URL(fileURLWithPath:CommandLine.arguments[2]+"/opening.jpg")) }
 }
}
sheet.unlockFocus()
let rep=NSBitmapImageRep(data:sheet.tiffRepresentation!)!
try! rep.representation(using:.jpeg,properties:[.compressionFactor:0.8])!.write(to:URL(fileURLWithPath:CommandLine.arguments[2]+"/contact.jpg"))
