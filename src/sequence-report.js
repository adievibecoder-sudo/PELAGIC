// The first frame carries the shared source manifest, the last carries full
// bounded histories. Intermediate records remain individually attributable.
export function sequenceReport(report,name,index,length){
  const at=i=>name.replace(/\.png$/,`_${i}.json`);
  const sequence={index,length,first:at(0),last:at(length-1)};
  const result={...report,sequence};
  if(index>0 && report.sourceStart){
    const {head,sha256}=report.sourceStart;
    result.sourceStart={head,sha256};
  }
  if(index<length-1){
    result.frameRecords=report.frameRecords.slice(-1);
    result.measurements=report.measurements.slice(-1);
    result.browserTasks=report.browserTasks.slice(-1);
    result.lightCache={...report.lightCache,history:report.lightCache.history.slice(-1)};
  }
  return result;
}
